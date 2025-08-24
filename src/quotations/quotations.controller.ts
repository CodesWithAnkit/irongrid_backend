import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CreateQuotationDto } from './dto/create-quotation.dto';
import { UpdateQuotationDto } from './dto/update-quotation.dto';
import { QuotationsService } from './quotations.service';
import { PdfService } from '../notifications/pdf/pdf.service';
import { HtmlPdfService } from '../notifications/pdf/html-pdf.service';
import { EmailService } from '../notifications/email/email.service';

@Controller('quotations')
@UseGuards(AuthGuard('jwt'))
export class QuotationsController {
  constructor(
    private readonly quotations: QuotationsService,
    private readonly pdf: PdfService,
    private readonly htmlPdf: HtmlPdfService,
    private readonly email: EmailService,
  ) {}

  @Post()
  create(@Body() dto: CreateQuotationDto, @Req() req: any) {
    const payload = req.user as { sub: number };
    return this.quotations.create(dto, payload?.sub);
  }

  @Get()
  list(@Query('skip') skip = '0', @Query('take') take = '20') {
    return this.quotations.findAll(parseInt(skip, 10) || 0, parseInt(take, 10) || 20);
  }

  @Get(':id')
  get(@Param('id', ParseIntPipe) id: number) {
    return this.quotations.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateQuotationDto) {
    return this.quotations.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.quotations.remove(id);
  }

  @Post(':id/email')
  queueEmail(@Param('id', ParseIntPipe) id: number, @Body('email') to: string) {
    return this.email.sendQuotationEmail(id, to);
  }

  @Post(':id/pdf')
  queuePdf(@Param('id', ParseIntPipe) id: number, @Query('format') format?: string) {
    if ((format || '').toLowerCase() === 'html') {
      return this.htmlPdf.generateQuotationPdfHtml(id).then((file: any) =>
        file && file.id ? { ...file, downloadUrl: `/api/files/${file.id}` } : file,
      );
    }
    return this.pdf.generateQuotationPdf(id).then((file: any) =>
      file && file.id ? { ...file, downloadUrl: `/api/files/${file.id}` } : file,
    );
  }
}
