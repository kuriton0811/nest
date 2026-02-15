import { UserEntity } from '../../domain/user.entity';
import { ApiProperty } from '@nestjs/swagger';

export class UserResponse {
  @ApiProperty({ example: 'a0ab0bf6-4ae0-4b72-a2a9-87bb46fd6d1f' })
  id!: string;
  @ApiProperty({ example: 'alice@example.com' })
  email!: string;
  @ApiProperty({ example: 'Alice' })
  name!: string;
  @ApiProperty({ enum: ['ADMIN', 'MEMBER'], example: 'MEMBER' })
  role!: 'ADMIN' | 'MEMBER';
  @ApiProperty({ example: true })
  isActive!: boolean;
  @ApiProperty({ type: String, format: 'date-time' })
  createdAt!: Date;
  @ApiProperty({ type: String, format: 'date-time' })
  updatedAt!: Date;

  static fromEntity(user: UserEntity): UserResponse {
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      isActive: user.isActive,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
