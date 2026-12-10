import express from 'express'; import cors from 'cors'; import authRoutes from './routes/auth'; import ticketRoutes from './routes/tickets'; import agentRoutes from './routes/agents';
const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' })); app.use(express.json({ limit: '1mb' }));
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes); app.use('/api/tickets', ticketRoutes); app.use('/api/agents', agentRoutes);
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => { console.error(err.message); res.status(500).json({ message: 'Something went wrong' }); });
export default app;
