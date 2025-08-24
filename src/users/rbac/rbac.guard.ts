import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RbacService } from './rbac.service';

@Injectable()
export class RbacGuard implements CanActivate {
  constructor(private reflector: Reflector, private rbac: RbacService) {}

  canActivate(context: ExecutionContext): boolean {
    const roles = this.reflector.get<string[]>('roles', context.getHandler()) || [];
    const { user } = context.switchToHttp().getRequest();
    const userRoles = (user?.roles || []) as string[];
    return roles.length ? this.rbac.hasRole(userRoles, roles) : true;
  }
}
