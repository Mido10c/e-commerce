import { CreateCouponDto } from '../dto/create-coupon.dto.js';
import { Coupon } from '../entities/coupon.entity.js';

export class CouponFactoryService {
  createCoupon(createCouponDto: CreateCouponDto, user: any) {
    const coupon = new Coupon();

    coupon.code = createCouponDto.code;
    coupon.discountAmount = createCouponDto.discountAmount;
    coupon.discountType = createCouponDto.discountType;
    coupon.assignedTo = createCouponDto.assignedTo.map((id) => ({
      customerId: id,
      count: 0,
    }));
    coupon.useBy = [];
    coupon.createdBy = user._id;
    coupon.updatedBy = user._id;
    coupon.fromDate = createCouponDto.fromDate;
    coupon.toDate = createCouponDto.toDate;
    coupon.active = createCouponDto.active;

    return coupon;
  }
}
