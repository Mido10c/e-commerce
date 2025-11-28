import { generateOTP, MESSAGE, sendMail } from '@common/helpers';
import {
  CustomerRepository,
  providerEnum,
  User,
  UserRepository,
} from '@models/index';
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { OAuth2Client } from 'google-auth-library';
import { hashPassword } from 'src/common/security/hash.security';
import { ConfirmEmailDto, ForgotPasswordDto, LoginDTO } from './dto';
import { ResetPasswordDto } from './dto/reset-password-auth.dto copy';
import { Customer } from './entities/auth.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly configService: ConfigService,
    private readonly customerRepository: CustomerRepository,
    private readonly userRepository: UserRepository,
    private readonly jwtService: JwtService,
    private readonly oAuth2Client: OAuth2Client,
  ) {}

  async register(customer: Customer) {
    const customerExist = await this.customerRepository.getOne({
      email: customer.email,
    });
    if (customerExist) throw new ConflictException(MESSAGE.User.alreadyExist);
    const createdCustomer = await this.customerRepository.create(customer);

    // send-email
    await sendMail({
      to: customer.email,
      subject: 'Verify Your Email',
      html: `<h1>Your OTP is ${customer.otp}</h1>`,
    });
    const { password, otp, otpExpiry, ...customreObj } = JSON.parse(
      JSON.stringify(createdCustomer),
    );

    return customreObj as Customer;
  }

  async comfirmEmail(confirmEmailDto: ConfirmEmailDto) {
    const { email, otp } = confirmEmailDto;
    const user = await this.userRepository.getOne({
      email: confirmEmailDto.email,
    });
    if (!user) throw new NotFoundException(MESSAGE.User.notFound);

    if (user.isVerified)
      throw new BadRequestException(MESSAGE.User.alreadyVerified);
    if (user.otp !== otp || (user.otpExpiry && user.otpExpiry < new Date()))
      throw new BadRequestException(MESSAGE.User.invalidOTP);
    await this.userRepository.updateOne(
      { email },
      { isVerified: true, $unset: { otp: 1, otpExpiry: 1 } },
    );
    return { message: MESSAGE.User.updated };
  }

  async login(loginDTO: LoginDTO) {
    const customerExist = await this.userRepository.getOne({
      email: loginDTO.email,
    });
    const match = await bcrypt.compare(
      loginDTO.password,
      customerExist?.password || '',
    );
    if (!customerExist || !match)
      throw new UnauthorizedException('invalid credentials');

    // genrate token
    const token = this.jwtService.sign(
      {
        _id: customerExist._id,
        email: customerExist.email,
        role: Customer.name,
      },
      { secret: this.configService.get('access').jwt_secret, expiresIn: '1h' },
    );
    return token;
  }

  async forgotPassword(forgotPasswordDto: ForgotPasswordDto) {
    const user = await this.userRepository.getOne({
      email: forgotPasswordDto.email,
    });
    if (!user) throw new NotFoundException(MESSAGE.User.notFound);

    const otp = generateOTP();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    await this.userRepository.updateOne(
      { email: user.email }, // forgotPasswordDto.email
      { otp, otpExpiry },
    );
    await sendMail({
      to: user.email,
      subject: 'Verify Your Email',
      html: `<h1>Your OTP is ${otp}</h1>`,
    });
    // emailEvent.emit('comfirmEmail', { to: user.email, otp });
    return { message: MESSAGE.User.sendOTP, success: true };
  }

  async resetPassword(resetPasswordDto: ResetPasswordDto) {
    const user = await this.userRepository.getOne({
      email: resetPasswordDto.email,
    });
    if (!user) throw new NotFoundException(MESSAGE.User.notFound);

    if (
      user.otp !== resetPasswordDto.otp ||
      (user.otpExpiry && user.otpExpiry < new Date())
    )
      throw new BadRequestException(MESSAGE.User.invalidOTP);

    // hashPassword
    const newHashPassword = await hashPassword(resetPasswordDto.newPassword);

    await this.userRepository.updateOne(
      { email: resetPasswordDto.email }, // forgotPasswordDto.email
      { password: newHashPassword, $unset: { otp: 1, otpExpiry: 1 } },
    );

    return { message: MESSAGE.User.resetPassword };
  }

  async loginWithGmail(idToken: string) {
    const ticket = await this.oAuth2Client.verifyIdToken({
      idToken,
      audience: this.configService.get('google').client_id,
    });
    const payload = ticket.getPayload();
    if (!payload)
      throw new BadRequestException(MESSAGE.Google.invalidGoogleToken);

    const { email, name } = payload;

    let user = await this.userRepository.getOne({ email });

    if (!user) {
      const createdUser = await this.userRepository.create({
        userName: name,
        email,
        isVerified: true,
        provider: providerEnum.Googel,
      });
      if (!createdUser) {
        throw new BadRequestException(MESSAGE.Google.failToCreate);
      }
      // Re-fetch to ensure we have a fully-typed User document
      user = await this.userRepository.getOne({ email });
      if (!user) {
        throw new BadRequestException(MESSAGE.Google.failToCreate);
      }
    }
    // genrate token
    const token = this.jwtService.sign(
      {
        _id: user._id,
        email: user.email,
        role: Customer.name,
      },
      { secret: this.configService.get('access').jwt_secret, expiresIn: '1h' },
    );
    return { message: MESSAGE.User.login, data: { token } };
  }
}
