import express from 'express';
import cors from 'cors';
import invoiceRoutes from './routes/invoiceRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/invoice', invoiceRoutes);

app.use(errorHandler);

export default app;
