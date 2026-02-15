import { IsEmail, IsEnum, IsString, MaxLength, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

enum UserRole {
  ADMIN = 'ADMIN',
  MEMBER = 'MEMBER',
}

// リクエストボディの型とバリデーションルールを定義するDTO。
// ValidationPipeにより、デコレータ条件を満たさないと400になる。
export class CreateUserRequest {
  @ApiProperty({
    example: 'alice@example.com',
    description: 'Unique email address of the user',
  })
  @IsEmail()
  email!: string;

  @ApiProperty({
    example: 'Alice',
    minLength: 2,
    maxLength: 50,
    description: 'Display name of the user',
  })
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  name!: string;

  @ApiProperty({
    enum: UserRole,
    example: UserRole.MEMBER,
    description: 'Role assigned to the user',
  })
  @IsEnum(UserRole)
  role!: UserRole;
}
