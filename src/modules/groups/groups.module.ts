import { Module } from '@nestjs/common';
import { PrismaModule } from '../../shared/prisma/prisma.module';
import { ListGroupsUseCase } from './application/use-cases/list-groups.use-case';
import { GROUP_REPOSITORY } from './domain/groups.repository';
import { PrismaGroupsRepository } from './infrastructure/prisma-groups.repository';
import { GroupsController } from './presentation/groups.controller';

@Module({
  imports: [PrismaModule],
  controllers: [GroupsController],
  providers: [
    ListGroupsUseCase,
    {
      provide: GROUP_REPOSITORY,
      useClass: PrismaGroupsRepository,
    },
  ],
})
export class GroupsModule {}