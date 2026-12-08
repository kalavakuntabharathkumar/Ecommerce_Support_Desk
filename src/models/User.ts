import { Schema, model, InferSchemaType } from 'mongoose';
const userSchema = new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['admin', 'agent'], default: 'agent' }
}, { timestamps: true });
export type UserRecord = InferSchemaType<typeof userSchema>;
export default model('User', userSchema);
