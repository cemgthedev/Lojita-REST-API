import { ROLE } from '@/modules/users/enums/role.enum';
import type { Request } from 'express';

export interface AuthenticatedUser {
  sub: number;
  email: string;
  role: ROLE;
}

export interface AuthenticatedRequest extends Request {
  user?: AuthenticatedUser;
}
