import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import incomeRoutes from './routes/income.routes.js';
import expenseRoutes from './routes/expense.routes.js';
import errorHandler from './middlewares/error.js';
import authRoutes from './routes/auth.routes.js';


const app = express();
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.use('/api/incomes', incomeRoutes);
app.use('/api/expenses', expenseRoutes);
app.use('/auth', authRoutes);

app.use(errorHandler);

export default app;
