import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { responsePaginate } from "src/commons/utils/pagination";
import { PaginationResult } from "src/commons/types/pagination.type";
import { searchContains } from "src/commons/utils/prisma-helper";

@Injectable()
export class __Name__Service {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, data: any) {
    try {
      return await this.prisma.__name__.create({
        data: { ...data, userId },
      });
    } catch (error) {
      throw new BadRequestException("Failed to create __name__");
    }
  }

  async findAll(pagination: PaginationResult, search?: string) {
    const where = search ? { name: searchContains(search) } : {};

    return responsePaginate(
      this.prisma.__name__.count({ where }),
      this.prisma.__name__.findMany({
        where,
        skip: pagination.skip,
        take: pagination.itemsPerPage,
        orderBy: { createdAt: "desc" },
      }),
      pagination,
    );
  }

  async findOne(id: string) {
    const record = await this.prisma.__name__.findUnique({ where: { id } });
    if (!record) throw new NotFoundException("__Name__ not found");
    return record;
  }
}
