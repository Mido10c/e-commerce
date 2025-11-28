import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ForgotPasswordDto } from './dto';
import { ConfirmEmailDto } from './dto/comfirm-email-auth.dto';
import { LoginDTO } from './dto/Login.dto';
import { RegisterDTO } from './dto/register.dto';
import { ResetPasswordDto } from './dto/reset-password-auth.dto copy';
import { AuthFactoryService } from './factory';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly authFactoryService: AuthFactoryService,
  ) {}

  @Post('/register')
  async register(@Body() registerDTO: RegisterDTO) {
    const customer = await this.authFactoryService.createCustomer(registerDTO);
    const createdCustomer = await this.authService.register(customer);
    return {
      message: 'Customer Registerd Successfully',
      success: true,
      data: createdCustomer,
    };
  }

  @Post('/confirm-email')
  async confirmEmail(@Body() confirmEmailDto: ConfirmEmailDto) {
    return await this.authService.comfirmEmail(confirmEmailDto);
  }

  @Post('/login')
  async login(@Body() loginDTO: LoginDTO) {
    const token = await this.authService.login(loginDTO);
    return {
      message: 'Login Successfully',
      success: true,
      data: { token },
    };
  }

  @Post('/login-with-gmail')
  async loginWithGmail(@Body('idToken') idToken: string) {
    const token = await this.authService.loginWithGmail(idToken);
    return {
      message: 'Login Successfully',
      success: true,
      data: { token },
    };
  }

  @Post('/forgot-password')
  async forgotPassword(@Body() forgotPasswordDto: ForgotPasswordDto) {
    return await this.authService.forgotPassword(forgotPasswordDto);
  }

  @Post('/reset-password')
  async resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
    return await this.authService.resetPassword(resetPasswordDto);
  }
}
