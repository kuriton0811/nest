import { Inject, Injectable } from '@nestjs/common';
import {
  GROUP_REPOSITORY,
  GroupRepository,
} from '../../domain/groups.repository';

@Injectable()
export class ListGroupsUseCase {
  constructor(
    @Inject(GROUP_REPOSITORY)
    private readonly groupRepository: GroupRepository,
  ) {}

  execute() {
    return this.groupRepository.findAll();
  }
}