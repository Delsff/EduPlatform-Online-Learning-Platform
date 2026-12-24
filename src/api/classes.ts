import { http } from './http';

export const SUBJECTS = [
  'Programming',
  'Design',
  'Business',
  'Languages',
  'Science',
  'Other',
] as const;

export interface ClassSettings {
  title: string;
  subject?: string;
  description?: string;
  maxStudents?: number;
  isOpen?: boolean;
}

export interface MyClass {
  id: string;
  title: string;
  subject: string;
  instructorName: string;
  membersCount: number;
  maxStudents: number;
  role: 'instructor' | 'student';
  accessCode?: string;
  createdAt: string;
}

export interface ClassDetails {
  id: string;
  title: string;
  subject: string;
  description: string;
  instructorName: string;
  maxStudents: number;
  isOpen: boolean;
  membersCount: number;
  role: 'instructor' | 'student';
  accessCode?: string;
  members?: { id: string; name: string }[];
}

export const classesApi = {
  create: (p: ClassSettings) =>
    http<{ id: string; title: string; accessCode: string }>('/classes', { body: p }),
  join: (p: { accessCode: string }) =>
    http<{ id: string; title: string }>('/classes/join', { body: p }),
  mine: () => http<MyClass[]>('/classes/mine'),
  get: (id: string) => http<ClassDetails>(`/classes/${id}`),
  update: (id: string, p: Partial<ClassSettings>) =>
    http<{ ok: boolean }>(`/classes/${id}`, { method: 'PATCH', body: p }),
  remove: (id: string) => http<{ ok: boolean }>(`/classes/${id}`, { method: 'DELETE' }),
  leave: (id: string) => http<{ ok: boolean }>(`/classes/${id}/leave`, { method: 'POST' }),
  kick: (id: string, userId: string) =>
    http<{ ok: boolean }>(`/classes/${id}/members/${userId}`, { method: 'DELETE' }),
};
