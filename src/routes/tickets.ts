import { Router } from 'express';
import { z } from 'zod';
import Ticket from '../models/Ticket';
import User from '../models/User';
import { AuthRequest, requireAuth } from '../middleware/auth';
const router = Router(); router.use(requireAuth);
const createTicket = z.object({ subject: z.string().min(3).max(160), customerEmail: z.string().email(), description: z.string().min(5).max(5000), priority: z.enum(['low','normal','high']).optional() });
router.get('/', async (req: AuthRequest, res) => {
  const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
  const filter: Record<string, unknown> = {};
  if (['open','in_progress','resolved'].includes(String(req.query.status))) filter.status = req.query.status;
  if (['low','normal','high'].includes(String(req.query.priority))) filter.priority = req.query.priority;
  if (req.query.cursor) filter._id = { $lt: req.query.cursor };
  const tickets = await Ticket.find(filter).sort({ _id: -1 }).limit(limit + 1).populate('assignedTo', 'name email').lean();
  const hasMore = tickets.length > limit; if (hasMore) tickets.pop();
  res.json({ items: tickets, nextCursor: hasMore ? String(tickets[tickets.length - 1]._id) : null });
});
router.post('/', async (req: AuthRequest, res) => {
  const parsed = createTicket.safeParse(req.body); if (!parsed.success) return res.status(400).json({ message: 'Invalid ticket details' });
  const ticket = await Ticket.create({ ...parsed.data, createdBy: req.user!.id }); res.status(201).json(ticket);
});
router.get('/:id', async (req, res) => {
  const ticket = await Ticket.findById(req.params.id).populate('assignedTo', 'name email');
  if (!ticket) return res.status(404).json({ message: 'Ticket not found' }); res.json(ticket);
});
router.patch('/:id', async (req, res) => {
  const parsed = z.object({ status: z.enum(['open','in_progress','resolved']).optional(), priority: z.enum(['low','normal','high']).optional(), subject: z.string().min(3).max(160).optional(), description: z.string().min(5).max(5000).optional() }).safeParse(req.body);
  if (!parsed.success || Object.keys(parsed.data || {}).length === 0) return res.status(400).json({ message: 'No valid ticket changes supplied' });
  const ticket = await Ticket.findByIdAndUpdate(req.params.id, parsed.data, { new: true, runValidators: true });
  if (!ticket) return res.status(404).json({ message: 'Ticket not found' }); res.json(ticket);
});
router.patch('/:id/assign', async (req, res) => {
  const parsed = z.object({ agentId: z.string().regex(/^[a-f\d]{24}$/i) }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: 'A valid agentId is required' });
  const agent = await User.findById(parsed.data.agentId); if (!agent) return res.status(404).json({ message: 'Agent not found' });
  const ticket = await Ticket.findByIdAndUpdate(req.params.id, { assignedTo: agent.id }, { new: true }).populate('assignedTo', 'name email');
  if (!ticket) return res.status(404).json({ message: 'Ticket not found' }); res.json(ticket);
});
export default router;
