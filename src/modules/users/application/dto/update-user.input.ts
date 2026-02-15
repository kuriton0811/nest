import { UserRole } from '../../domain/user.entity';

export class UpdateUserInput {
  email?: string;
  name?: string;
  role?: UserRole;
  isActive?: boolean;
}
