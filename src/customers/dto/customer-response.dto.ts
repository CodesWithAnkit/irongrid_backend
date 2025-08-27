import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CustomerType, PaymentTerms } from '@prisma/client';

export class CustomerResponseDto {
  @ApiProperty({
    description: 'Unique customer identifier',
    example: 'cm1cust123abc456def789'
  })
  id: string;

  @ApiProperty({
    description: 'Company or business name',
    example: 'Acme Industries Ltd.'
  })
  companyName: string;

  @ApiProperty({
    description: 'Primary contact person name',
    example: 'John Smith'
  })
  contactPerson: string;

  @ApiProperty({
    description: 'Primary email address',
    example: 'john.smith@acme.com'
  })
  email: string;

  @ApiPropertyOptional({
    description: 'Primary phone number',
    example: '+91-9876543210'
  })
  phone?: string;

  @ApiPropertyOptional({
    description: 'Alternate phone number',
    example: '+91-9876543211'
  })
  alternatePhone?: string;

  @ApiPropertyOptional({
    description: 'Complete business address',
    example: '123 Industrial Area, Sector 5, Near Metro Station'
  })
  address?: string;

  @ApiPropertyOptional({
    description: 'City name',
    example: 'Mumbai'
  })
  city?: string;

  @ApiPropertyOptional({
    description: 'State or province name',
    example: 'Maharashtra'
  })
  state?: string;

  @ApiPropertyOptional({
    description: 'Country name',
    example: 'India'
  })
  country?: string;

  @ApiPropertyOptional({
    description: 'Postal or ZIP code',
    example: '400001'
  })
  postalCode?: string;

  @ApiProperty({
    description: 'Type of customer business',
    enum: CustomerType,
    example: CustomerType.LARGE_ENTERPRISE
  })
  customerType: CustomerType;

  @ApiProperty({
    description: 'Credit limit in INR',
    example: 500000
  })
  creditLimit: number;

  @ApiProperty({
    description: 'Payment terms for invoices',
    enum: PaymentTerms,
    example: PaymentTerms.NET_30
  })
  paymentTerms: PaymentTerms;

  @ApiPropertyOptional({
    description: 'Tax identification number',
    example: 'PAN123456789'
  })
  taxId?: string;

  @ApiPropertyOptional({
    description: 'GST registration number',
    example: '27ABCDE1234F1Z5'
  })
  gstNumber?: string;

  @ApiPropertyOptional({
    description: 'Additional notes about the customer',
    example: 'Key customer for industrial machinery'
  })
  notes?: string;

  @ApiProperty({
    description: 'Whether the customer is active',
    example: true
  })
  isActive: boolean;

  @ApiProperty({
    description: 'Customer creation timestamp',
    example: '2024-01-15T10:30:00Z'
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Last update timestamp',
    example: '2024-01-20T14:45:00Z'
  })
  updatedAt: Date;

  // Optional aggregated data
  @ApiPropertyOptional({
    description: 'Total number of quotations for this customer',
    example: 15
  })
  totalQuotations?: number;

  @ApiPropertyOptional({
    description: 'Total value of all quotations in INR',
    example: 2500000
  })
  totalQuotationValue?: number;

  @ApiPropertyOptional({
    description: 'Number of approved quotations',
    example: 8
  })
  approvedQuotations?: number;

  @ApiPropertyOptional({
    description: 'Customer lifetime value in INR',
    example: 1800000
  })
  lifetimeValue?: number;

  @ApiPropertyOptional({
    description: 'Last interaction date',
    example: '2024-01-18T16:20:00Z'
  })
  lastInteractionAt?: Date;

  @ApiPropertyOptional({
    description: 'Recent quotations (limited to 5)',
    type: 'array',
    items: {
      type: 'object',
      properties: {
        id: { type: 'string', example: 'cm1quo123abc456def789' },
        quotationNumber: { type: 'string', example: 'QUO-2024-000123' },
        status: { type: 'string', example: 'SENT' },
        totalAmount: { type: 'number', example: 125000 },
        createdAt: { type: 'string', format: 'date-time' }
      }
    }
  })
  recentQuotations?: Array<{
    id: string;
    quotationNumber: string;
    status: string;
    totalAmount: number;
    createdAt: Date;
  }>;
}

export class PaginatedCustomersResponseDto {
  @ApiProperty({
    description: 'Array of customer records',
    type: [CustomerResponseDto]
  })
  data: CustomerResponseDto[];

  @ApiProperty({
    description: 'Pagination metadata',
    type: 'object',
    properties: {
      page: { type: 'number', example: 1 },
      limit: { type: 'number', example: 20 },
      total: { type: 'number', example: 150 },
      totalPages: { type: 'number', example: 8 },
      hasNext: { type: 'boolean', example: true },
      hasPrev: { type: 'boolean', example: false }
    }
  })
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };

  @ApiProperty({
    description: 'Response timestamp',
    example: '2024-01-20T10:30:00Z'
  })
  timestamp: string;
}

export class CustomerAnalyticsDto {
  @ApiProperty({
    description: 'Customer lifetime value in INR',
    example: 1800000
  })
  lifetimeValue: number;

  @ApiProperty({
    description: 'Total number of quotations',
    example: 25
  })
  totalQuotations: number;

  @ApiProperty({
    description: 'Number of approved quotations',
    example: 15
  })
  approvedQuotations: number;

  @ApiProperty({
    description: 'Quotation conversion rate as percentage',
    example: 60
  })
  conversionRate: number;

  @ApiProperty({
    description: 'Average quotation value in INR',
    example: 125000
  })
  averageQuotationValue: number;

  @ApiProperty({
    description: 'Total orders placed',
    example: 12
  })
  totalOrders: number;

  @ApiProperty({
    description: 'Average response time to quotations in hours',
    example: 48
  })
  averageResponseTime: number;

  @ApiProperty({
    description: 'Monthly quotation trends',
    type: 'array',
    items: {
      type: 'object',
      properties: {
        month: { type: 'string', example: '2024-01' },
        quotations: { type: 'number', example: 5 },
        value: { type: 'number', example: 625000 },
        conversions: { type: 'number', example: 3 }
      }
    }
  })
  monthlyTrends: Array<{
    month: string;
    quotations: number;
    value: number;
    conversions: number;
  }>;

  @ApiProperty({
    description: 'Interaction history summary',
    type: 'object',
    properties: {
      totalInteractions: { type: 'number', example: 45 },
      lastInteraction: { type: 'string', format: 'date-time' },
      interactionTypes: {
        type: 'object',
        properties: {
          email: { type: 'number', example: 25 },
          phone: { type: 'number', example: 15 },
          meeting: { type: 'number', example: 5 }
        }
      }
    }
  })
  interactions: {
    totalInteractions: number;
    lastInteraction: Date;
    interactionTypes: {
      email: number;
      phone: number;
      meeting: number;
    };
  };
}