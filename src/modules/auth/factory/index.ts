import { generateOTP } from '@common/helpers';
import { Injectable } from '@nestjs/common';
import { hashPassword } from 'src/common/security/hash.security';
import { RegisterDTO } from '../dto/register.dto';
import { Customer } from '../entities/auth.entity';

@Injectable()
export class AuthFactoryService {
  async createCustomer(registerDTO: RegisterDTO) {
    const customer = new Customer();
    customer.email = registerDTO.email;
    customer.userName = registerDTO.userName;

    customer.password = await hashPassword(registerDTO.password as string);
    customer.otp = generateOTP();
    customer.otpExpiry = new Date(Date.now() + 5 * 60 * 1000);
    customer.isVerified = false;
    customer.dob = registerDTO.dob;

    return customer;
  }
}
