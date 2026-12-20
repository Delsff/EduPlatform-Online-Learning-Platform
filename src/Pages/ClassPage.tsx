import { Link, useParams, useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar/Navbar';
import {
  useClass,
  useDeleteClass,
  useKickStudent,
  useLeaveClass,
  useUpdateClass,
} from '../hooks/useClasses';
import { useState } from 'react';

export default function ClassPage() {
  const { id = '' } = useParams();
  const { data, isLoading, error } = useClass(id);
  const navigate = useNavigate();
  const update = useUpdateClass(id);
  const remove = useDeleteClass(id);
  const leave = useLeaveClass(id);
  const kick = useKickStudent(id);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const actionError = update.error ?? remove.error ?? leave.error ?? kick.error;

  return (
    <>
      <Navbar variant='light' />
      <main className='mx-auto w-full max-w-[800px] px-4 py-10'>
        {isLoading && <p className='text-center text-[#696984]'>Loading...</p>}
        {error && (
          <div className='text-center'>
            <p className='text-red-500'>{error.message}</p>
            <Link to='/' className='mt-4 inline-block text-[#49BBBD] hover:underline'>
              Home
            </Link>
          </div>
        )}
        {data && (
          <>
            <div className='flex flex-wrap items-center gap-3'>
              <h1 className='font-[Poppins] text-3xl font-bold text-[#2F327D]'>{data.title}</h1>
              <span className='rounded-full bg-[#49BBBD]/15 px-3 py-1 text-sm font-medium text-[#2F8F91]'>
                {data.subject}
              </span>
              <span className='rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-600'>
                {data.role === 'instructor' ? 'Instructor' : 'Student'}
              </span>
            </div>
            <p className='mt-2 text-sm text-[#696984]'>Instructor: {data.instructorName}</p>
            {data.description && <p className='mt-4 text-[#696984]'>{data.description}</p>}
            <div className='mt-6 grid gap-4 sm:grid-cols-2'>
              <div className='rounded-2xl border border-gray-200 p-4'>
                <p className='text-sm text-[#696984]'>Students</p>
                <p className='text-2xl font-bold text-[#2F327D]'>
                  {data.membersCount} / {data.maxStudents}
                </p>
              </div>
              <div className='rounded-2xl border border-gray-200 p-4'>
                <p className='text-sm text-[#696984]'>Enrollment</p>
                <p className='text-2xl font-bold text-[#2F327D]'>
                  {data.isOpen ? 'Open' : 'Closed'}
                </p>
              </div>
            </div>
            <div className='mt-6 flex flex-wrap items-center gap-3'>
              {data.role === 'instructor' ? (
                <>
                  <button
                    type='button'
                    disabled={update.isPending}
                    onClick={() => update.mutate({ isOpen: !data.isOpen })}
                    className='h-10 cursor-pointer rounded-full border border-[#49BBBD] px-5 text-sm font-medium text-[#2F8F91] transition hover:bg-[#49BBBD]/10 disabled:opacity-60'
                  >
                    {data.isOpen ? 'Close enrollment' : 'Open enrollment'}
                  </button>
                  {confirmDelete ? (
                    <>
                      <button
                        type='button'
                        disabled={remove.isPending}
                        onClick={() => remove.mutate(undefined, { onSuccess: () => navigate('/') })}
                        className='h-10 cursor-pointer rounded-full bg-red-500 px-5 text-sm font-medium text-white transition hover:bg-red-600 disabled:opacity-60'
                      >
                        Yes, delete
                      </button>
                      <button
                        type='button'
                        onClick={() => setConfirmDelete(false)}
                        className='h-10 cursor-pointer rounded-full border border-gray-300 px-5 text-sm font-medium text-gray-700 hover:bg-gray-100'
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      type='button'
                      onClick={() => setConfirmDelete(true)}
                      className='h-10 cursor-pointer rounded-full border border-red-300 px-5 text-sm font-medium text-red-500 transition hover:bg-red-50'
                    >
                      Delete class
                    </button>
                  )}
                </>
              ) : (
                <button
                  type='button'
                  disabled={leave.isPending}
                  onClick={() => leave.mutate(undefined, { onSuccess: () => navigate('/') })}
                  className='h-10 cursor-pointer rounded-full border border-red-300 px-5 text-sm font-medium text-red-500 transition hover:bg-red-50 disabled:opacity-60'
                >
                  Leave class
                </button>
              )}
            </div>
            {actionError && <p className='mt-3 text-sm text-red-500'>{actionError.message}</p>}
            {data.role === 'instructor' && (
              <>
                <div className='mt-6 rounded-2xl bg-gray-100 p-4'>
                  <p className='text-sm text-[#696984]'>Access code — send it to the students</p>
                  <div className='mt-1 flex items-center justify-between'>
                    <span className='text-2xl font-bold tracking-widest text-[#2F327D]'>
                      {data.accessCode}
                    </span>
                    <button
                      type='button'
                      onClick={() => navigator.clipboard.writeText(data.accessCode ?? '')}
                      className='cursor-pointer text-sm font-medium text-[#49BBBD]'
                    >
                      Copy
                    </button>
                  </div>
                </div>
                <h2 className='mt-8 font-[Poppins] text-xl font-semibold text-[#2F327D]'>
                  Students
                </h2>
                {data.members?.length ? (
                  <ul className='mt-3 divide-y divide-gray-100 rounded-2xl border border-gray-200'>
                    {data.members.map((m) => (
                      <li
                        key={m.id}
                        className='flex items-center justify-between px-4 py-3 text-[#2F327D]'
                      >
                        {m.name}
                        <button
                          type='button'
                          onClick={() => kick.mutate(m.id)}
                          disabled={kick.isPending}
                          className='cursor-pointer text-sm text-red-500 hover:underline disabled:opacity-60'
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className='mt-3 text-[#696984]'>No one has joined yet.</p>
                )}
              </>
            )}
          </>
        )}
      </main>
    </>
  );
}
