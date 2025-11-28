import { DiscountType, IsValidDiscount } from '@common/types';
import {
  IsArray,
  IsEnum,
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
import { Types } from 'mongoose';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  name: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  description: string;

  @IsMongoId()
  @IsNotEmpty()
  categoryId: Types.ObjectId;

  @IsMongoId()
  @IsNotEmpty()
  brandId: Types.ObjectId;

  @IsNumber()
  @IsNotEmpty()
  price: number;

  @IsValidDiscount()
  discountAmount: number;

  @IsNumber()
  @IsOptional()
  stock: number;

  @IsEnum(DiscountType) // or IsString()
  @IsOptional()
  discountType: DiscountType;

  @IsArray()
  @IsString({ each: true }) // each = cheak each value of array is string
  colors: string[];

  @IsArray()
  @IsString({ each: true })
  sizes: string[];
}
