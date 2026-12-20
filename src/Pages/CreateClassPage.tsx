import { useForm, type SubmitHandler } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar/Navbar';
import { SUBJECTS } from '../api/classes';
import { useCreateClass } from '../hooks/useClasses';

type FormValues = {
  title: string;
  subject: string;
  description: string;
  maxStudents: number;
  isOpen: boolean;
};

const schema = yup.object({
  title: yup.string().required('This field is required').min(3, 'At least 3 characters').max(80),
  subject: yup.string().required('Choose a subject'),
  description: yup.string().max(500, 'Maximum 500 characters').default(''),
  maxStudents: yup
    .number()
    .typeError('Enter a number')
    .integer('Whole number only')
    .min(1, 'At least 1')
    .max(200, 'Maximum 200')
    .required('This field is required'),
  isOpen: yup.boolean().required(),
});

const field =
  'w-full rounded-full border border-[#49BBBD] px-6 text-[15px] outline-none transition-colors focus:border-[#3EA5A6]';

export default function CreateClassPage() {
  const navigate = useNavigate();
  const { mutate, isPending, error } = useCreateClass();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      title: '',
      subject: SUBJECTS[0],
      description: '',
      maxStudents: 30,
      isOpen: true,
    },
  });
  const onSubmit: SubmitHandler<FormValues> = (values) => {
    mutate(values, { onSuccess: (c) => navigate(`/classes/${c.id}`) });
  };
  const Err = ({ msg }: { msg?: string }) =>
    msg ? <p className='font-[Poppins] text-xs text-[red]'>{msg}</p> : null;
  return (
    <>
      <Navbar variant='light' />
      <main className='mx-auto w-full max-w-[640px] px-4 py-10'>
        <h1 className='text-center font-[Poppins] text-3xl font-bold text-[#2F327D]'>
          Create your classroom
        </h1>
        <p className='mt-2 text-center text-[#696984]'>
          Set up the class. An access code for students will appear once it has been created.
        </p>
        <form onSubmit={handleSubmit(onSubmit)} className='mt-8 flex flex-col gap-5'>
          <div className='flex flex-col gap-1.5'>
            <label className='font-medium text-[15px] text-[#2F327D]'>Class title</label>
            <input
              {...register('title')}
              placeholder='e.g., React for beginners'
              className={`${field} h-12`}
            />
            <Err msg={errors.title?.message} />
          </div>
          <div className='flex flex-col gap-1.5'>
            <label className='font-medium text-[15px] text-[#2F327D]'>Subject</label>
            <select {...register('subject')} className={`${field} h-12 bg-white`}>
              {SUBJECTS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <Err msg={errors.subject?.message} />
          </div>
          <div className='flex flex-col gap-1.5'>
            <label className='font-medium text-[15px] text-[#2F327D]'>Description</label>
            <textarea
              {...register('description')}
              rows={4}
              placeholder='What will students learn?'
              className='w-full resize-none rounded-2xl border border-[#49BBBD] px-6 py-3 text-[15px] outline-none focus:border-[#3EA5A6]'
            />
            <Err msg={errors.description?.message} />
          </div>
          <div className='flex flex-col gap-1.5'>
            <label className='font-medium text-[15px] text-[#2F327D]'>Max students</label>
            <input
              type='number'
              {...register('maxStudents', { valueAsNumber: true })}
              className={`${field} h-12`}
            />
            <Err msg={errors.maxStudents?.message} />
          </div>
          <label className='flex cursor-pointer select-none items-center gap-2 font-[Poppins] text-sm'>
            <input type='checkbox' {...register('isOpen')} className='h-4 w-4 accent-[#49BBBD]' />
            Accepting new students
          </label>
          {error && <p className='text-center text-sm text-[red]'>{error.message}</p>}
          <div className='flex justify-end gap-3'>
            <Link
              to='/'
              className='flex h-12 items-center rounded-full border border-gray-300 px-6 font-medium text-gray-700 hover:bg-gray-100'
            >
              Cancel
            </Link>
            <button
              type='submit'
              disabled={isPending}
              className='h-12 cursor-pointer rounded-full bg-[#49BBBD] px-8 font-[Poppins] text-lg font-medium text-white transition hover:bg-[#3EA5A6] disabled:opacity-60'
            >
              {isPending ? 'Creating...' : 'Create class'}
            </button>
          </div>
        </form>
      </main>
    </>
  );
}
