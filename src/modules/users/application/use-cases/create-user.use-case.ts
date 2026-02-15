import { ConflictException, Inject, Injectable } from '@nestjs/common';
import {
  USER_REPOSITORY,
  UserRepository,
} from '../../domain/user.repository';
import { CreateUserInput } from '../dto/create-user.input';

@Injectable()
export class CreateUserUseCase {
  // USER_REPOSITORYトークンに紐づく実装が注入される（現在はPrismaUsersRepository）。
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository,
  ) {}

  async execute(input: CreateUserInput) {
    // メールアドレスの一意性をアプリケーション層でも先にチェックする。
    const existing = await this.userRepository.findByEmail(input.email);
    if (existing) {
      throw new ConflictException('User email already exists');
    }

    return this.userRepository.create(input);
  }
}
