import { RegisterRequest } from './dto/register.request.js';
import { AuthUtils } from '../../utils/auth.utils.js';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../../entities/user.entity.js';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class RegisterHandler {
  constructor(
    @InjectRepository(User) // Inject the User repository
    private readonly userRepository: Repository<User>, // auto-create the userRepository property
    private readonly authService: AuthUtils,
    private readonly jwtService: JwtService,
  ) {}

  async Handle(
    registerRequest: RegisterRequest,
  ): Promise<{ access_token: string }> {
    // Check if the user already exists
    const existingUser = await this.userRepository.exists({
      where: { Email: registerRequest.Email },
    });

    if (existingUser) {
      throw new UnauthorizedException(
        `User with email ${registerRequest.Email} already exists`,
      );
    }

    // Call the hashPassword method from AuthService
    var hashedPassword = await this.authService.hashPassword(
      registerRequest.Password,
    );

    // Create a new user with the hashed password
    const newUser = this.userRepository.create({
      FirstName: registerRequest.FirstName,
      LastName: registerRequest.LastName,
      Email: registerRequest.Email,
      Password: hashedPassword,
    });
    // Save the new user to the database
    const user = await this.userRepository.save(newUser);

    // Generate a JWT token for the new user
    const token = await this.jwtService.signAsync({
      sub: user.Id,
      email: user.Email,
      firstName: user.FirstName,
      lastName: user.LastName,
    });

    //letter add jwt token generation logic here if needed

    return { access_token: token };
  }
}
