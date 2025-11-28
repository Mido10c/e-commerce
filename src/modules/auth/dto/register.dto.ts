import { providerEnum } from '@models/*';
import { Transform } from 'class-transformer';
import {
  IsDate,
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
  ValidateIf,
} from 'class-validator';

export class RegisterDTO {
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(20)
  userName: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ValidateIf((user) => user.provider === providerEnum.System || !user.provider)
  @IsString()
  @IsNotEmpty()
  password?: string;

  @Transform(({ value }) => {
    return new Date(value);
  })
  @IsDate()
  dob: Date;
}
