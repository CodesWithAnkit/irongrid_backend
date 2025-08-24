import { Injectable } from '@nestjs/common';

@Injectable()
export class RbacService {
  hasRole(userRoles: string[], roles: string[]): boolean {
    return roles.some((r) => userRoles.includes(r));
  }
}
