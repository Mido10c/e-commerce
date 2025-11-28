import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { string } from 'zod';

export enum providerEnum {
  System = 'SYSTEM',
  Googel = 'GOOGEL',
}
@Schema({
  timestamps: true,
  discriminatorKey: 'role',
  toJSON: { virtuals: true },
})
export class User {
  readonly _id: Types.ObjectId;
  @Prop({ type: String })
  userName: string;

  @Prop({ type: String, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({
    type: String,
    trim: true,
    required: function () {
      return this.provider === providerEnum.System;
    },
  })
  password?: string;

  @Prop({ type: String })
  otp: string;

  @Prop({ type: Date })
  otpExpiry: Date;

  @Prop({ type: Boolean, default: false })
  isVerified: boolean;

  @Prop({ type: String, enum: providerEnum, default: providerEnum.System })
  provider: providerEnum;
}

export const userSchema = SchemaFactory.createForClass(User);
