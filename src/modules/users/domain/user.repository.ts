import { UserEntity, UserRole } from './user.entity';

export type CreateUserPayload = {
  email: string;
  name: string;
  role: UserRole;
};

export type UpdateUserPayload = {
  email?: string;
  name?: string;
  role?: UserRole;
  isActive?: boolean;
};

// 永続化層の抽象インターフェース。
// UseCaseはこの契約だけに依存し、Prismaなど具体実装には依存しない。
export interface UserRepository {
  create(payload: CreateUserPayload): Promise<UserEntity>;
  findById(id: string): Promise<UserEntity | null>;
  findByEmail(email: string): Promise<UserEntity | null>;
  findAll(): Promise<UserEntity[]>;
  update(id: string, payload: UpdateUserPayload): Promise<UserEntity>;
  delete(id: string): Promise<void>;
}

// Nest DIで interface を識別するためのトークン。
export const USER_REPOSITORY = Symbol('USER_REPOSITORY');
