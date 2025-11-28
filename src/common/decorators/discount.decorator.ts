import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
} from 'class-validator';
import { DiscountType } from '../types';

export function IsValidDiscount(validationOptions?: ValidationOptions) {
  return function (object: any, propertyName: string) {
    registerDecorator({
      name: 'IsValidDiscount',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          const obj = args.object as any;
          const { discountType } = obj;

          if (discountType === DiscountType.percentage) {
            return typeof value === 'number' && value >= 0;
          }
          if (discountType === DiscountType.fixed_amount) {
            return typeof value === 'number' && value >= 0;
          }
          return true; // allow if no discountType
        },

        defaultMessage(args: ValidationArguments) {
          const obj = args.object as any;
          const { discountType } = obj;

          if (discountType === DiscountType.percentage) {
            return 'Discount amount cannot exceed 100 when type is precintage';
          }
          if (discountType === DiscountType.fixed_amount) {
            return 'Discount amount must be a valid positive number';
          }
          return 'Invalid discont amount';
        },
      },
    });
  };
}
