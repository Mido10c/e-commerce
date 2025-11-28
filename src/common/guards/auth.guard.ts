import { UserRepository } from '@models/common';
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { PUBLIC } from '@common/decorators';
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly userRepository: UserRepository,
    private readonly reflector: Reflector,
  ) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    try {
      const isPublic = this.reflector.get(PUBLIC, context.getHandler());
      if (isPublic) return true;

      const request = context.switchToHttp().getRequest();
      const { authorization } = request.headers;
      const payload = this.jwtService.verify<{
        _id: string;
        email: string;
        role: string;
      }>(authorization, {
        secret: this.configService.get('access').jwt_secret,
      });
      const userExist = await this.userRepository.getOne({
        _id: payload._id,
      });
      if (!userExist) throw new NotFoundException('User Not Found');
      request.user = userExist;

      return true;
    } catch (error) {
      throw new UnauthorizedException(error.message);
    }
  }
}
