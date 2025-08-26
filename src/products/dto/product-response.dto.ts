import { Currency } from '@prisma/client';
import { Decimal } from '@prisma/client/runtime/library';

export class CategoryResponseDto {
  id: string;
  name: string;
  description?: string;
  parentId?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  
  parent?: CategoryResponseDto;
  children?: CategoryResponseDto[];
  productCount?: number;
}

export class ProductResponseDto {
  id: string;
  sku: string;
  name: string;
  description?: string;
  categoryId?: string;
  basePrice: Decimal;
  currency: Currency;
  specifications?: any;
  images: string[];
  inventoryCount?: number;
  minOrderQty: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  
  category?: CategoryResponseDto;
  
  // Computed fields
  effectivePrice?: number;
  isInStock?: boolean;
  totalSold?: number;
  averageRating?: number;
}

export class PaginatedProductsResponseDto {
  data: ProductResponseDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export class ProductPricingRuleDto {
  id: string;
  productId: string;
  customerType?: string;
  minQuantity: number;
  maxQuantity?: number;
  discountPercent: Decimal;
  fixedPrice?: Decimal;
  validFrom: Date;
  validUntil?: Date;
  isActive: boolean;
  createdAt: Date;
}

export class ProductAnalyticsDto {
  totalProducts: number;
  activeProducts: number;
  outOfStockProducts: number;
  lowStockProducts: number;
  averagePrice: number;
  topSellingProducts: Array<{
    product: ProductResponseDto;
    totalSold: number;
    revenue: number;
  }>;
  categoryBreakdown: Array<{
    category: CategoryResponseDto;
    productCount: number;
    totalValue: number;
  }>;
  priceDistribution: Array<{
    range: string;
    count: number;
  }>;
}

export class PricingCalculationDto {
  productId: string;
  customerId?: string;
  quantity: number;
  basePrice: number;
  applicableRules: ProductPricingRuleDto[];
  finalPrice: number;
  totalDiscount: number;
  discountPercentage: number;
}