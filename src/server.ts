import 'dotenv/config'; import 'express-async-errors'; import app from './app'; import { connectDatabase } from './config/db';
const port = Number(process.env.PORT) || 4000;
connectDatabase().then(() => app.listen(port, () => console.log(`SupportDesk API listening on ${port}`))).catch(error => { console.error('Database connection failed', error); process.exit(1); });
