import { prisma } from '../db.js';


export const IncomeService = {
  list: () => prisma.income.findMany({ orderBy: { date: 'desc' } }),
  create: (data) => prisma.income.create({ data }),
  remove: (id) => prisma.income.delete({ where: { id: Number(id) } }),
};
