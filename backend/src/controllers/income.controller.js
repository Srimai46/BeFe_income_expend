import { IncomeService } from '../services/income.service.js';

export const list = async (req, res, next) => {
  try {
    res.json(await IncomeService.list());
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
    const item = await IncomeService.create({
      amount,
      date: date ? new Date(date) : new Date(),
    });
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
};

export const update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { amount, date } = req.body;
    const updated = await IncomeService.update(Number(id), {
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
    await IncomeService.remove(Number(req.params.id));
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};
