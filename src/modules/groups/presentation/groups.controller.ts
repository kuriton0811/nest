import { Controller, Get } from "@nestjs/common";
import { ListGroupsUseCase } from "../application/use-cases/list-groups.use-case";
import { GroupResponse } from "./dto/groups.response";

@Controller('groups')
export class GroupsController {
  constructor(private readonly listGroupsUseCase: ListGroupsUseCase) {}

  @Get()
  async list(): Promise<GroupResponse[]> {
    const groups = await this.listGroupsUseCase.execute();
    return groups.map((group) => GroupResponse.fromEntity(group));
  }
}