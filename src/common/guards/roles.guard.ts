import { PUBLIC, ROLES, Roles } from '@common/decorators';
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const isPublic = this.reflector.get(PUBLIC, context.getHandler());
    if (isPublic) return true;
    
    const request = context.switchToHttp().getRequest();
    const rolers = this.reflector.getAllAndMerge(ROLES, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!rolers.includes(request.user.role))
      throw new UnauthorizedException('Not Allowed');
    return true;
  }
}
