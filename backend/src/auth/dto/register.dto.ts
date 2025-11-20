// register.dto.ts
import { IsEmail, isEmpty, IsNotEmpty, MinLength } from 'class-validator';

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @MinLength(6)
  password: string;
  fullName: string;
  phone: string;
  address: string;
}
