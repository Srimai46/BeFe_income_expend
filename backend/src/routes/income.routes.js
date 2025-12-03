import { Router } from 'express';

import * as incomeController from '../controllers/income.controller.js';
import { authMiddleware } from '../middlewares/auth.js';

const router = Router();
router.get('/',authMiddleware, incomeController.list);
router.post('/',authMiddleware, incomeController.create);
router.delete('/:id',authMiddleware, incomeController.remove);

export default router;
