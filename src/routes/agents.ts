import { Router } from 'express'; import User from '../models/User'; import { requireAuth } from '../middleware/auth';
const router = Router(); router.use(requireAuth);
router.get('/', async (_req, res) => { const agents = await User.find({}, 'name email role').sort({ name: 1 }).lean(); res.json(agents); });
export default router;
