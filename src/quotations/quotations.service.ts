import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateQuotationDto } from './dto/create-quotation.dto';
import { UpdateQuotationDto } from './dto/update-quotation.dto';

@Injectable()
export class QuotationsService {
  constructor(private prisma: PrismaService) {}

  private generateQuotationNumber() {
    const ts = new Date().toISOString().replace(/[-:TZ.]/g, '').slice(0, 14);
    const rand = Math.floor(Math.random() * 1000)
      .toString()
      .padStart(3, '0');
    return `Q-${ts}-${rand}`;
  }

  async create(dto: CreateQuotationDto, createdByUserId?: number) {
    if (!dto.items || dto.items.length === 0) {
      throw new Error('Quotation requires at least one item');
    }

    const itemsCalc = dto.items.map((it) => {
      const qty = Number(it.quantity);
      const unit = Number(it.unitPrice);
      const discount = Number(it.discount ?? 0);
      const total = qty * unit - discount;
      return { ...it, total };
    });

    const subtotal = itemsCalc.reduce((s, i) => s + i.quantity * i.unitPrice, 0);
    const discountTotal = itemsCalc.reduce((s, i) => s + Number(i.discount ?? 0), 0);
    const taxTotal = 0; // Phase 1: tax omitted
    const total = subtotal - discountTotal + taxTotal;

    const quotationNumber = this.generateQuotationNumber();

    return this.prisma.quotation.create({
      data: {
        quotationNumber,
        customerId: dto.customerId,
        validUntil: dto.validUntil ? new Date(dto.validUntil) : undefined,
        subtotal: subtotal.toFixed(2),
        discountTotal: discountTotal.toFixed(2),
        taxTotal: taxTotal.toFixed(2),
        total: total.toFixed(2),
        createdByUserId,
        items: {
          create: itemsCalc.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
            unitPrice: Number(i.unitPrice).toFixed(2),
            discount: Number(i.discount ?? 0).toFixed(2),
            total: Number(i.total).toFixed(2),
          })),
        },
      },
      include: { items: true },
    });
  }

  findAll(skip = 0, take = 20) {
    return this.prisma.quotation.findMany({
      skip,
      take,
      orderBy: { createdAt: 'desc' },
      include: { customer: true },
    });
  }

  findOne(id: number) {
    return this.prisma.quotation.findUnique({ where: { id }, include: { items: true, customer: true } });
  }

  update(id: number, dto: UpdateQuotationDto) {
    return this.prisma.quotation.update({
      where: { id },
      data: {
        status: dto.status,
        validUntil: dto.validUntil ? new Date(dto.validUntil) : undefined,
      },
      include: { items: true },
    });
  }

  remove(id: number) {
    return this.prisma.quotation.delete({ where: { id } });
  }
}
