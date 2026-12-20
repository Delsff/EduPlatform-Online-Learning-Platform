import { Link } from 'react-router-dom';
import { useMyClasses } from '../../../hooks/useClasses';
import { useAuthStore } from '../../../store/useAuthStore';
import { motion } from 'motion/react';

export const MyClasses: React.FC = () => {
  const user = useAuthStore((s) => s.user);
  const { data, isLoading, error } = useMyClasses();

  if (!user) return null;

  return (
    <section className='mx-auto mt-12 w-full max-w-[1300px] px-4'>
      <h2 className='mb-4 text-center text-2xl font-bold text-[#2F327D]'>My classes</h2>
      {isLoading && <p className='text-center text-[#696984]'>Loading...</p>}
      {error && <p className='text-center text-red-500'>{error.message}</p>}
      {data?.length === 0 && (
        <p className='text-center text-[#696984]'>
          No classes yet: create your own or enter an access code.
        </p>
      )}
      <ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {data?.map((c, i) => (
          <motion.li
            key={c.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: Math.min(i, 5) * 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link
              to={`/classes/${c.id}`}
              className='block rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md'
            >
              <div className='flex items-start justify-between gap-2'>
                <h3 className='font-[Poppins] text-lg font-semibold text-[#2F327D]'>{c.title}</h3>
                <span className='shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600'>
                  {c.role === 'instructor' ? 'Instructor' : 'Student'}
                </span>
              </div>
              <p className='mt-1 text-sm text-[#696984]'>
                {c.subject} · {c.membersCount}/{c.maxStudents} students
              </p>
              {c.accessCode && (
                <p className='mt-3 font-bold tracking-widest text-[#2F327D]'>{c.accessCode}</p>
              )}
            </Link>
          </motion.li>
        ))}
      </ul>
    </section>
  );
};
