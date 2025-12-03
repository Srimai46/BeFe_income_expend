import { ExpenseService } from '../services/expense.service.js';

export const list = async (req, res, next) => {
  try {
    res.json(await ExpenseService.list());
  } catch (err) {
    next(err);
  }
};

export const getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = await ExpenseService.getById(Number(id));
    if (!item) {
      return res.status(404).json({ error: 'Expense not found' });
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
};

export const create = async (req, res, next) => {
  try {
    const { amount, date } = req.body;
    if (amount == null) {
      return res.status(400).json({ error: 'amount ต้องมี' });
    }
    const created = await ExpenseService.create({
      amount,
      date: date ? new Date(date) : new Date(),
    });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
};

export const update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { amount, date } = req.body;
    const updated = await ExpenseService.update(Number(id), {
      amount,
      date: date ? new Date(date) : undefined,
    });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

export const remove = async (req, res, next) => {
  try {
    await ExpenseService.remove(Number(req.params.id));
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};
