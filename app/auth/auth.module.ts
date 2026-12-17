import jwtConfig from '@/auth/config/jwt.config';
import { BcryptService } from '@/auth/hashing/bcrypt.service';
import { HashingService } from '@/auth/hashing/hashing.service';
import { User } from '@/entities/user.entity';
import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { AuthTokenGuard } from './guards/auth.guard';
import { RolesGuard } from './guards/roles.guard';

@Global()
@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    ConfigModule.forFeature(jwtConfig),
    JwtModule.registerAsync(jwtConfig.asProvider()),
  ],
  controllers: [AuthController],
  providers: [
    {
      provide: HashingService,
      useClass: BcryptService,
    },
    AuthService,
    AuthTokenGuard,
    RolesGuard,
  ],
  exports: [
    HashingService,
    JwtModule,
    ConfigModule,
    AuthTokenGuard,
    RolesGuard,
  ],
})
export class AuthModule {}
