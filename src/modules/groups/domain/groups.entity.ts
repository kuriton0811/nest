export class GroupEntity {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  static toEntity(group: any): GroupEntity {
    return new GroupEntity(
      group.id,
      group.name,
      group.createdAt,
      group.updatedAt,
    );
  }
}