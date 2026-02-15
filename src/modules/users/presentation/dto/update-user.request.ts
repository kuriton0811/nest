import { IsBoolean, IsEmail, IsEnum, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

enum UserRole {
  ADMIN = 'ADMIN',
  MEMBER = 'MEMBER',
}

export class UpdateUserRequest {
  @ApiPropertyOptional({
    example: 'alice@example.com',
    description: 'Unique email address of the user',
  })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({
    example: 'Alice Updated',
    minLength: 2,
    maxLength: 50,
    description: 'Display name of the user',
  })
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  name?: string;

  @ApiPropertyOptional({
    enum: UserRole,
    example: UserRole.ADMIN,
    description: 'Role assigned to the user',
  })
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;

  @ApiPropertyOptional({
    example: true,
    description: 'Whether the user is active',
  })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
