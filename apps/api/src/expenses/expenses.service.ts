import { ExpenseStatus } from "@fleetcare/types";
import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateExpenseDto, UpdateExpenseDto } from "./dto/expense.dto";

@Injectable()
export class ExpensesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.expense.findMany({
      orderBy: { date: "desc" },
      include: {
        vehicle: true,
        driver: true,
        dispatchOrder: true,
      },
    });
  }

  async findOne(id: string) {
    const expense = await this.prisma.expense.findUnique({
      where: { id },
      include: {
        vehicle: true,
        driver: true,
        dispatchOrder: true,
      },
    });

    if (!expense) {
      throw new NotFoundException("Expense not found");
    }

    return expense;
  }

  create(dto: CreateExpenseDto) {
    return this.prisma.expense.create({
      data: dto,
    });
  }

  update(id: string, dto: UpdateExpenseDto) {
    return this.prisma.expense.update({
      where: { id },
      data: dto,
    });
  }

  remove(id: string) {
    return this.prisma.expense.delete({
      where: { id },
    });
  }

  approve(id: string) {
    return this.prisma.expense.update({
      where: { id },
      data: {
        status: ExpenseStatus.APPROVED,
      },
    });
  }

  reject(id: string) {
    return this.prisma.expense.update({
      where: { id },
      data: {
        status: ExpenseStatus.REJECTED,
      },
    });
  }
}
