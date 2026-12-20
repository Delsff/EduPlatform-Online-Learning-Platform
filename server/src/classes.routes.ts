import { Router } from 'express';
import { isValidObjectId } from 'mongoose';
import { z } from 'zod';
import { classesStore } from './classes.store.js';
import { ClassModel, UserModel } from './class.model.js';
import { requireAuth } from './auth.middleware.js';

export const classesRouter = Router();

const SUBJECTS = ['Programming', 'Design', 'Business', 'Languages', 'Science', 'Other'] as const;

const createSchema = z.object({
  title: z.string().trim().min(3, 'Name: at least 3 characters').max(80),
  subject: z.enum(SUBJECTS),
  description: z.string().trim().max(500, 'Description: maximum 500 characters').default(''),
  maxStudents: z.number().int().min(1, 'At least 1 student').max(200, 'Maximum of 200 students'),
  isOpen: z.boolean().default(true),
});

const joinSchema = z.object({
  accessCode: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^TOTC-\d{4}$/, 'Invalid code format (example: TOTC-8492)'),
});

const updateSchema = z
  .object({
    title: z.string().trim().min(3, 'Name: minimum 3 characters').max(80),
    subject: z.enum(SUBJECTS),
    description: z.string().trim().max(500, 'Description: maximum 500 characters'),
    maxStudents: z.number().int().min(1, 'At least 1 student').max(200, 'Maximum of 200 students'),
    isOpen: z.boolean(),
  })
  .partial();

classesRouter.post('/', requireAuth, async (req, res) => {
  const parsed = createSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: parsed.error.issues[0].message });
  }
  const user = await UserModel.findById(res.locals.userId);
  if (!user) return res.status(401).json({ message: 'User not found' });
  const created = await classesStore.create({
    ...parsed.data,
    instructorName: user.name,
    instructorId: String(user._id),
  });
  res.status(201).json({
    id: String(created._id),
    title: created.title,
    accessCode: created.accessCode,
  });
});

classesRouter.post('/join', requireAuth, async (req, res) => {
  const parsed = joinSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: parsed.error.issues[0].message });
  }
  const userId = res.locals.userId as string;
  const found = await ClassModel.findOne({ accessCode: parsed.data.accessCode });
  if (!found) return res.status(404).json({ message: 'A class with this code was not found' });
  const isOwner = String(found.instructorId) === userId;
  const already = found.members.some((m) => String(m) === userId);
  if (isOwner || already) {
    return res.json({ id: String(found._id), title: found.title });
  }
  if (!found.isOpen) {
    return res.status(403).json({ message: 'Enrollment for this class is closed' });
  }
  const updated = await ClassModel.findOneAndUpdate(
    { _id: found._id, $expr: { $lt: [{ $size: '$members' }, '$maxStudents'] } },
    { $addToSet: { members: userId } },
    { new: true },
  );
  if (!updated)
    return res.status(409).json({ message: 'There are no empty seats in the classroom.' });
  res.json({ id: String(updated._id), title: updated.title });
});

classesRouter.get('/mine', requireAuth, async (_req, res) => {
  const userId = res.locals.userId as string;
  const items = await ClassModel.find({ $or: [{ instructorId: userId }, { members: userId }] })
    .sort({ createdAt: -1 })
    .lean();
  res.json(
    items.map((c) => {
      const isOwner = String(c.instructorId) === userId;
      return {
        id: String(c._id),
        title: c.title,
        subject: c.subject,
        instructorName: c.instructorName,
        membersCount: (c.members ?? []).length,
        maxStudents: c.maxStudents,
        role: isOwner ? 'instructor' : 'student',
        accessCode: isOwner ? c.accessCode : undefined,
        createdAt: c.createdAt,
      };
    }),
  );
});

classesRouter.get('/:id', requireAuth, async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) return res.status(404).json({ message: 'Class not found' });
  const c = await ClassModel.findById(id).lean();
  if (!c) return res.status(404).json({ message: 'Class not found' });
  const userId = res.locals.userId as string;
  const isOwner = String(c.instructorId) === userId;
  const isMember = (c.members ?? []).some((m) => String(m) === userId);
  if (!isOwner && !isMember) {
    return res.status(403).json({ message: 'You do not have access to this class' });
  }
  const base = {
    id: String(c._id),
    title: c.title,
    subject: c.subject,
    description: c.description,
    instructorName: c.instructorName,
    maxStudents: c.maxStudents,
    isOpen: c.isOpen,
    membersCount: (c.members ?? []).length,
  };
  if (!isOwner) return res.json({ ...base, role: 'student' });
  const students = await UserModel.find({ _id: { $in: c.members } })
    .select('name')
    .lean();
  res.json({
    ...base,
    role: 'instructor',
    accessCode: c.accessCode,
    members: students.map((s) => ({ id: String(s._id), name: s.name })),
  });
});

classesRouter.patch('/:id', requireAuth, async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) return res.status(404).json({ message: 'Class not found' });
  const parsed = updateSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: parsed.error.issues[0].message });
  }
  if (Object.keys(parsed.data).length === 0) {
    return res.status(400).json({ message: 'No data available for update' });
  }
  const c = await ClassModel.findOne({ _id: id, instructorId: res.locals.userId });
  if (!c) return res.status(404).json({ message: 'Class not found' });
  if (parsed.data.maxStudents !== undefined && parsed.data.maxStudents < c.members.length) {
    return res
      .status(400)
      .json({ message: 'The limit is lower than the current number of students' });
  }
  c.set(parsed.data);
  await c.save();
  res.json({ ok: true });
});

classesRouter.delete('/:id', requireAuth, async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) return res.status(404).json({ message: 'Class not found' });
  const deleted = await ClassModel.findOneAndDelete({ _id: id, instructorId: res.locals.userId });
  if (!deleted) return res.status(404).json({ message: 'Class not found' });
  res.json({ ok: true });
});

classesRouter.post('/:id/leave', requireAuth, async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) return res.status(404).json({ message: 'Class not found' });
  const r = await ClassModel.updateOne(
    { _id: id, members: res.locals.userId },
    { $pull: { members: res.locals.userId } },
  );
  if (r.matchedCount === 0)
    return res.status(404).json({ message: 'You are not a member of this class' });
  res.json({ ok: true });
});

classesRouter.delete('/:id/members/:userId', requireAuth, async (req, res) => {
  const { id, userId } = req.params;
  if (!isValidObjectId(id) || !isValidObjectId(userId)) {
    return res.status(404).json({ message: 'Not found' });
  }
  const r = await ClassModel.updateOne(
    { _id: id, instructorId: res.locals.userId },
    { $pull: { members: userId } },
  );
  if (r.matchedCount === 0) return res.status(404).json({ message: 'Class not found' });
  res.json({ ok: true });
});
