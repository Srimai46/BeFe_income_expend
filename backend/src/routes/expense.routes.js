import { Router } from 'express';

import * as expenseController from '../controllers/expense.controller.js';
import { authMiddleware } from '../middlewares/auth.js';

const router = Router();

router.get('/',authMiddleware, expenseController.list);
router.get('/:id',authMiddleware, expenseController.getById);
router.post('/',authMiddleware, expenseController.create);
router.put('/:id',authMiddleware, expenseController.update);
router.delete('/:id',authMiddleware, expenseController.remove);

export default router;
