import { QuotationStatus } from '@prisma/client';
import { Decimal } from '@prisma/client/runtime/library';

export class QuotationItemResponseDto {
  id: string;
  productId: string;
  quantity: number;
  unitPrice: Decimal;
  discountPercentage: Decimal;
  discountAmount: Decimal;
  lineTotal: Decimal;
  customSpecifications?: any;
  deliveryTimeline?: string;
  product?: {
    id: string;
    sku: string;
    name: string;
    description?: string;
  };
}

export class QuotationResponseDto {
  id: string;
  quotationNumber: string;
  customerId: string;
  status: QuotationStatus;
  subtotal: Decimal;
  discountAmount: Decimal;
  taxAmount: Decimal;
  totalAmount: Decimal;
  validUntil?: Date;
  termsConditions?: string;
  notes?: string;
  pdfUrl?: string;
  emailSentAt?: Date;
  customerViewedAt?: Date;
  customerRespondedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  createdByUserId?: string;
  
  customer?: {
    id: string;
    companyName: string;
    contactPerson: string;
    email: string;
  };
  
  items: QuotationItemResponseDto[];
  
  createdBy?: {
    id: string;
    firstName?: string;
    lastName?: string;
    email: string;
  };
}

export class PaginatedQuotationsResponseDto {
  data: QuotationResponseDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export class QuotationAnalyticsDto {
  totalQuotations: number;
  conversionRate: number;
  averageValue: number;
  averageResponseTime: number;
  statusBreakdown: Record<QuotationStatus, number>;
  monthlyTrends: Array<{
    month: string;
    count: number;
    value: number;
    conversionRate: number;
  }>;
}