import { Test } from '@nestjs/testing'; import { CustomersService } from './customers.service'; import { PrismaService } from '../prisma/prisma.service';

describe('CustomersService', () => {
    let service: CustomersService; const prisma = { customer: { create: jest.fn(), findMany: jest.fn(), findUnique: jest.fn(), update: jest.fn(), delete: jest.fn(), }, } as any;

    beforeAll(async () => { const moduleRef = await Test.createTestingModule({ providers: [CustomersService, { provide: PrismaService, useValue: prisma },], }).compile(); service = moduleRef.get(CustomersService); });

    it('creates a customer', async () => { prisma.customer.create.mockResolvedValue({ id: 1, name: 'Acme' }); const out = await service.create({ name: 'Acme' } as any); expect(out).toEqual({ id: 1, name: 'Acme' }); expect(prisma.customer.create).toHaveBeenCalledWith({ data: { name: 'Acme' } }); });

    it('lists customers with pagination', async () => { prisma.customer.findMany.mockResolvedValue([{ id: 1 }]); const out = await service.findAll(0, 10); expect(out).toEqual([{ id: 1 }]); expect(prisma.customer.findMany).toHaveBeenCalledWith({ skip: 0, take: 10, orderBy: { createdAt: 'desc' } }); });
});