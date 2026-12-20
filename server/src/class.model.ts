import { Schema, model } from 'mongoose';

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
  },
  { timestamps: true },
);

const classSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    subject: { type: String, required: true },
    description: { type: String, default: '', trim: true },
    maxStudents: { type: Number, default: 30, min: 1, max: 200 },
    isOpen: { type: Boolean, default: true },
    instructorName: { type: String, required: true, trim: true },
    instructorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    members: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    accessCode: { type: String, required: true, unique: true },
  },
  { timestamps: true },
);

export const ClassModel = model('Class', classSchema);
export const UserModel = model('User', userSchema);
