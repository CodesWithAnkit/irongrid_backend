import { Type } from 'class-transformer';
import { IsArray, IsDateString, IsInt, IsNotEmpty, IsOptional, IsPositive, Min, ValidateNested } from 'class-validator';

export class QuotationItemInputDto {
  @IsInt()
  @IsPositive()
  productId!: number;

  @IsInt()
  @Min(1)
  quantity!: number;

  // Unit price in currency minor units or decimal number; accept number
  @IsPositive()
  unitPrice!: number;

  @IsOptional()
  @Min(0)
  discount?: number; // flat discount per line
}

export class CreateQuotationDto {
  @IsInt()
  @IsPositive()
  customerId!: number;

  @IsOptional()
  @IsDateString()
  validUntil?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => QuotationItemInputDto)
  items!: QuotationItemInputDto[];
}
