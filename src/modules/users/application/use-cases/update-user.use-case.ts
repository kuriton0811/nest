import { ConflictException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
  USER_REPOSITORY,
  UserRepository,
} from '../../domain/user.repository';
import { UpdateUserInput } from '../dto/update-user.input';

@Injectable()
export class UpdateUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository,
  ) {}

  async execute(id: string, input: UpdateUserInput) {
    // 先に存在確認を行い、なければ404を返す。
    const existing = await this.userRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('User not found');
    }

    // email変更時のみ重複チェックを行う。
    if (input.email && input.email !== existing.email) {
      const emailOwner = await this.userRepository.findByEmail(input.email);
      if (emailOwner) {
        throw new ConflictException('User email already exists');
      }
    }

    return this.userRepository.update(id, input);
  }
}
