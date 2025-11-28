import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

@Schema({
  timestamps: true,
  discriminatorKey: 'role',
  toJSON: { virtuals: true },
})
export class Seller {
  readonly _id: Types.ObjectId;
  userName: string;
  email: string;
  password: string;

  @Prop({ type: String, required: true })
  whatsAppLink: string;
}

export const sellerSchema = SchemaFactory.createForClass(Seller);
