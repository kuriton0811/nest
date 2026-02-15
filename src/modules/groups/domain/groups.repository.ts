import { GroupEntity } from "./groups.entity";

export interface GroupRepository {
  findAll(): Promise<GroupEntity[]>;
}

export const GROUP_REPOSITORY = Symbol('GROUP_REPOSITORY');