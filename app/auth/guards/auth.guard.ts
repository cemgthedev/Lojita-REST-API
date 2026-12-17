import jwtConfig from '@/auth/config/jwt.config';
import {
  AuthenticatedRequest,
  AuthenticatedUser,
} from '@/auth/types/authenticated-request';
import { ROLE } from '@/modules/users/enums/role.enum';
import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthTokenGuard implements CanActivate {
  constructor(
    @Inject(jwtConfig.KEY)
    private readonly jwtConfiguration: ConfigType<typeof jwtConfig>,
    private readonly jwtService: JwtService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();

    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException('Usuário não autenticado');
    }

    try {
      const payload: unknown = await this.jwtService.verifyAsync(
        token,
        this.jwtConfiguration,
      );
      if (!this.isAuthenticatedUser(payload)) {
        throw new UnauthorizedException('Token inválido');
      }
      request.user = payload;
    } catch {
      throw new UnauthorizedException('Token inválido ou expirado');
    }

    return true;
  }

  private extractTokenFromHeader(
    request: AuthenticatedRequest,
  ): string | undefined {
    const authorization = request.headers?.authorization;

    if (!authorization || typeof authorization !== 'string') {
      return;
    }

    return /^Bearer\s+(\S+)$/i.exec(authorization)?.[1];
  }

  private isAuthenticatedUser(payload: unknown): payload is AuthenticatedUser {
    if (typeof payload !== 'object' || payload === null) {
      return false;
    }

    const user = payload as Record<string, unknown>;
    return (
      Number.isInteger(user.sub) &&
      typeof user.email === 'string' &&
      Object.values(ROLE).some((role) => role === user.role)
    );
  }
}
