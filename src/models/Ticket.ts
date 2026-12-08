import { Schema, model } from 'mongoose';
const ticketSchema = new Schema({
  subject: { type: String, required: true, trim: true, maxlength: 160 },
  customerEmail: { type: String, required: true, lowercase: true, trim: true },
  description: { type: String, required: true, maxlength: 5000 },
  status: { type: String, enum: ['open', 'in_progress', 'resolved'], default: 'open' },
  priority: { type: String, enum: ['low', 'normal', 'high'], default: 'normal' },
  assignedTo: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });
// Supports the common status queue and stable cursor ordering.
ticketSchema.index({ status:  1, _id: -1 });
ticketSchema.index({ assignedTo: 1, status: 1, _id: -1 });
export default model('Ticket', ticketSchema);
