import { DiscountType, IsValidDiscount, IsValidToDate } from '@common/types';
import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsDate,
  IsEnum,
  IsMongoId,
  IsNotEmpty,
  IsString,
  Length,
  MinDate
} from 'class-validator';
import { Types } from 'mongoose';

export class CreateCouponDto {
  @IsString()
  @IsNotEmpty()
  @Length(5, 5)
  code: string;

  @IsValidDiscount()
  discountAmount: number;

  @IsEnum(DiscountType)
  @IsNotEmpty()
  discountType: DiscountType;

  @Transform(({ value }) => {
    return new Date(value);
  })
  @IsDate()
  @MinDate(new Date(Date.now() - 24 * 60 * 60 * 1000))
  fromDate: Date;

  @Transform(({ value }) => {
    return new Date(value);
  })
  @IsDate()
  @IsValidToDate()
  toDate: Date;

  @IsBoolean()
  active: boolean;

  @IsMongoId({ each: true })
  assignedTo: Types.ObjectId[];
}
