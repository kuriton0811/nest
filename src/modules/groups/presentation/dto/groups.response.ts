import { GroupEntity } from "../../domain/groups.entity";

export class GroupResponse {
  id!: string;
  name!: string;
  createdAt!: Date;
  updatedAt!: Date;

  static fromEntity(group: GroupEntity): GroupResponse {
    return {
      id: group.id,
      name: group.name,
      createdAt: group.createdAt,
      updatedAt: group.updatedAt,
    };
  }
}