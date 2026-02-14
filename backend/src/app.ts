import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env';
import { errorHandler } from './middleware/errorHandler';
import { notFound } from './middleware/notFound';
import authRouter from './modules/auth/auth.routes';
import availabilityRouter from './modules/availability/availability.routes';
import bookingRouter from './modules/booking/booking.routes';
import linkRouter from './modules/link/link.routes';

const app: Application = express();

app.use(helmet());
app.use(
    cors({
        origin: env.FRONTEND_URL,
        credentials: true,
    })
);
app.use(express.json());

// API Routes
app.use('/api/auth', authRouter);
app.use('/api/availability', availabilityRouter);
app.use('/api/booking', bookingRouter);
app.use('/api/link', linkRouter);

// Error handling
app.use(notFound);
app.use(errorHandler);

export default app;
