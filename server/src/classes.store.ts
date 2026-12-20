import { randomInt } from 'node:crypto';
import { ClassModel } from './class.model.js';

const generateAccessCode = () => `TOTC-${randomInt(1000, 10000)}`;

export const classesStore = {
  async create(data: {
    title: string;
    subject: string;
    description: string;
    maxStudents: number;
    isOpen: boolean;
    instructorName: string;
    instructorId: string;
  }) {
    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        return await ClassModel.create({ ...data, accessCode: generateAccessCode() });
      } catch (err: any) {
        if (err?.code !== 11000) throw err;
      }
    }
    throw new Error('Could not generate a unique access code');
  },
  findByCode(code: string) {
    return ClassModel.findOne({ accessCode: code }).lean();
  },
};
