import { ExpenseStatus } from "@fleetcare/types";
import { Injectable } from "@nestjs/common";
import { CreateExpenseDto, UpdateExpenseDto } from "./dto/expense.dto";

@Injectable()
export class ExpensesService {
  findAll() {
    return { endpoint: "expenses.findAll", implemented: false };
  }

  findOne(id: string) {
    return { endpoint: "expenses.findOne", id, implemented: false };
  }

  create(dto: CreateExpenseDto) {
    return { endpoint: "expenses.create", dto, implemented: false };
  }

  update(id: string, dto: UpdateExpenseDto) {
    return { endpoint: "expenses.update", id, dto, implemented: false };
  }

  remove(id: string) {
    return { endpoint: "expenses.remove", id, implemented: false };
  }

  approve(id: string) {
    return {
      endpoint: "expenses.approve",
      id,
      status: ExpenseStatus.APPROVED,
      implemented: false,
    };
  }

  reject(id: string) {
    return {
      endpoint: "expenses.reject",
      id,
      status: ExpenseStatus.REJECTED,
      implemented: false,
    };
  }
}
