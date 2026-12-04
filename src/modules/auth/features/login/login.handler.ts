import { LoginRequest } from './dto/login.request.js';
import { AuthUtils } from '../../utils/auth.utils.js';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../../entities/user.entity.js';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class LoginHandler {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
    private readonly authService: AuthUtils,
  ) {}

  async handle(Request: LoginRequest): Promise<{ access_token: string }> {
    // Verify if password and Email existe for an user in the database
    const user = await this.userRepository.findOne({
      where: {
        Email: Request.Email,
      },
    });

    const login_exception = new UnauthorizedException(
      'Invalid email or password',
    );

    if (!user) {
      throw login_exception;
    }

    const isPasswordValid = await this.authService.verifyPassword(
      Request.Password,
      user.Password,
    );

    if (!isPasswordValid) {
      throw login_exception;
    }

    const token = await this.jwtService.signAsync({
      sub: user.Id,
      email: user.Email,
      firstName: user.FirstName,
      lastName: user.LastName,
    });

    return { access_token: token };
  }
}
