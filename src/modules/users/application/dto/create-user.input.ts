import { UserRole } from '../../domain/user.entity';

export class CreateUserInput {
  email!: string;
  name!: string;
  role!: UserRole;
}
