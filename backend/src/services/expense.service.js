import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const ExpenseService = {
  list: () => prisma.expense.findMany({ orderBy: { date: 'desc' } }),
  getById: (id) => prisma.expense.findUnique({ where: { id: Number(id) } }),
  create: (data) => prisma.expense.create({ data }),
  update: (id, data) =>
    prisma.expense.update({ where: { id: Number(id) }, data }),
  remove: (id) => prisma.expense.delete({ where: { id: Number(id) } }),
};
