import { Injectable } from '@nestjs/common';
import { User } from '@prisma/client';
import { PrismaService } from '../../../shared/prisma/prisma.service';
import {
  CreateUserPayload,
  UpdateUserPayload,
  UserRepository,
} from '../domain/user.repository';
import { UserEntity } from '../domain/user.entity';

@Injectable()
export class PrismaUsersRepository implements UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(payload: CreateUserPayload): Promise<UserEntity> {
    const user = await this.prisma.user.create({
      data: payload,
    });
    return this.toEntity(user);
  }

  async findById(id: string): Promise<UserEntity | null> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    return user ? this.toEntity(user) : null;
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    const user = await this.prisma.user.findUnique({ where: { email } });
    return user ? this.toEntity(user) : null;
  }

  async findAll(): Promise<UserEntity[]> {
    const users = await this.prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return users.map((user) => this.toEntity(user));
  }

  async update(id: string, payload: UpdateUserPayload): Promise<UserEntity> {
    const user = await this.prisma.user.update({
      where: { id },
      data: payload,
    });
    return this.toEntity(user);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.user.delete({ where: { id } });
  }

  private toEntity(user: User): UserEntity {
    // DBモデル(User)をドメインモデル(UserEntity)へ変換する。
    // ドメイン層をORM依存から切り離すための変換ポイント。
    return new UserEntity(
      user.id,
      user.email,
      user.name,
      user.role,
      user.isActive,
      user.createdAt,
      user.updatedAt,
    );
  }
}
