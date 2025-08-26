import { CustomerType, PaymentTerms } from '@prisma/client';
import { Decimal } from '@prisma/client/runtime/library';

export class CustomerResponseDto {
  id: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone?: string;
  alternatePhone?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  customerType: CustomerType;
  creditLimit: Decimal;
  paymentTerms: PaymentTerms;
  taxId?: string;
  gstNumber?: string;
  notes?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  
  // Computed fields
  totalQuotations?: number;
  totalOrders?: number;
  lifetimeValue?: number;
  lastInteractionAt?: Date;
}

export class PaginatedCustomersResponseDto {
  data: CustomerResponseDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export class CustomerInteractionDto {
  id: string;
  customerId: string;
  userId: string;
  type: string;
  subject?: string;
  description?: string;
  scheduledAt?: Date;
  completedAt?: Date;
  createdAt: Date;
  
  user?: {
    id: string;
    firstName?: string;
    lastName?: string;
    email: string;
  };
}

export class CustomerSegmentDto {
  segment: string;
  count: number;
  totalValue: number;
  averageValue: number;
  customers: CustomerResponseDto[];
}

export class CustomerAnalyticsDto {
  totalCustomers: number;
  activeCustomers: number;
  newCustomersThisMonth: number;
  averageLifetimeValue: number;
  topCustomersByValue: Array<{
    customer: CustomerResponseDto;
    lifetimeValue: number;
  }>;
  segmentBreakdown: Record<CustomerType, number>;
  monthlyGrowth: Array<{
    month: string;
    newCustomers: number;
    totalValue: number;
  }>;
}

export class ImportResultDto {
  totalProcessed: number;
  successfulImports: number;
  failedImports: number;
  errors: Array<{
    row: number;
    field: string;
    message: string;
  }>;
  duplicatesFound: number;
  duplicatesSkipped: number;
}