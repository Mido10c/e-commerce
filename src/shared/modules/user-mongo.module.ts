import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  Admin,
  AdminRepository,
  adminSchema,
  Customer,
  CustomerRepository,
  customerSchema,
  Seller,
  SellerRepository,
  sellerSchema,
  User,
  UserRepository,
  userSchema,
} from 'src/models';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: User.name,
        schema: userSchema,
        discriminators: [
          { name: Seller.name, schema: sellerSchema },
          { name: Customer.name, schema: customerSchema },
          { name: Admin.name, schema: adminSchema },
        ],
      },
    ]),
  ],
  controllers: [],
  providers: [
    SellerRepository,
    AdminRepository,
    CustomerRepository,
    UserRepository,
  ],
  exports: [
    CustomerRepository,
    AdminRepository,
    SellerRepository,
    UserRepository,
  ],
})
export class UserMongoModule {}
