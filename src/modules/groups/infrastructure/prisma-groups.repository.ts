import { PrismaService } from '../../../shared/prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import { GroupEntity } from '../domain/groups.entity';
import { GroupRepository } from '../domain/groups.repository';

@Injectable()
export class PrismaGroupsRepository implements GroupRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<GroupEntity[]> {
    const groups = [
      {
        id: '1',
        name: 'Group 1',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '2',
        name: 'Group 2',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      
    ];
    return groups.map((group) => GroupEntity.toEntity(group));
  }
}