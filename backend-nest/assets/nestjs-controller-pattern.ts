import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Query,
} from "@nestjs/common";
import { __Name__Service } from "./__name__.service";
import { Auth } from "src/commons/decorators/auth.decorator";
import { Message } from "src/commons/decorators/message.decorator";
import { Pagination } from "src/commons/decorators/pagination.decorator";
import { GetCurrentUser } from "src/commons/decorators/get-current-user.decorator";
import { PaginationResult } from "src/commons/types/pagination.type";
import { Role } from "src/commons/types/role.type";

@Controller("__name__")
export class __Name__Controller {
  constructor(private readonly __name__Service: __Name__Service) {}

  @Post()
  @Auth([Role.USER])
  @Message("Successfully created __name__")
  async create(@GetCurrentUser("sub") userId: string, @Body() createDto: any) {
    return await this.__name__Service.create(userId, createDto);
  }

  @Get()
  @Auth()
  @Message("Successfully retrieved __name__ list")
  async findAll(@Pagination() pagination: PaginationResult) {
    return await this.__name__Service.findAll(pagination);
  }

  @Get(":id")
  @Auth()
  @Message("Successfully retrieved __name__ details")
  async findOne(@Param("id") id: string) {
    return await this.__name__Service.findOne(id);
  }
}
