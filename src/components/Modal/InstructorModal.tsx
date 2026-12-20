import { useCreateClass } from '../../hooks/useClasses';
import { useTotcModalStore } from '../../store/useTotcModalStore';
import React, { useState } from 'react';
import { useAuthStore } from '../../store/useAuthStore';
import { useToggleWindow } from '../../store/Window';

export const InstructorModal: React.FC = () => {
  const isOpen = useTotcModalStore((s) => s.modal === 'instructor');
  if (!isOpen) return null;
  return <InstructorModalContent />;
};

const InstructorModalContent: React.FC = () => {
  const close = useTotcModalStore((s) => s.close);
  const user = useAuthStore((s) => s.user);
  const [title, setTitle] = useState('');
  const [instructorName, setInstructorName] = useState('');
  const { mutate, data, error, isPending } = useCreateClass();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate({ title });
  };
  const { openWindow } = useToggleWindow();

  const inputCls =
    'w-full h-12 px-4 rounded-xl border border-gray-300 outline-none focus:border-[#49BBBD] transition font-medium text-gray-800';

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4'>
      <div className='w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl text-left'>
        <h3 className='text-2xl font-bold text0-[#2F327D] mb-2'>Create Your Classroom</h3>
        {!user ? (
          <>
            <p className='text-[#696984] text-sm mb-6'>
              To create a class, you need to sign in to your account.
            </p>
            <div className='flex justify-end gap-3'>
              <button
                type='button'
                onClick={close}
                className='px-5 py-2.5 rounded-full border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition cursor-pointer'
              >
                Cancel
              </button>
              <button
                type='button'
                onClick={() => {
                  close();
                  openWindow('login');
                }}
                className='px-5 py-2.5 rounded-full bg-[#49BBBD] text-white font-medium hover:bg-[#38999A] transition cursor-pointer'
              >
                Log in
              </button>
            </div>
          </>
        ) : data ? (
          <>
            <p className='text-[#696984] text-sm mb-4'>
              Class "{data.title}" has been created. Send this code to your students:
            </p>
            <div className='mb-6 flex items-center justify-between rounded-xl bg-gray-100 px-4 py-3'>
              <span className='text-xl font-bold tracking-widest text-[#2F327D]'>
                {data.accessCode}
              </span>
              <button
                type='button'
                onClick={() => navigator.clipboard.writeText(data.accessCode)}
                className='text-sm font-medium text-[#49BBBD] cursor-pointer'
              >
                Copy
              </button>
            </div>
            <div className='flex justify-end'>
              <button
                type='button'
                onClick={close}
                className='px-5 py-2.5 rounded-full bg-[#49BBBD] text-white font-medium hover:bg-[#38999A] transition cursor-pointer'
              >
                Done
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
            <p className='text-[#696984] text-sm'>
              Set up your class and get an access code for your students.
            </p>
            <input
              className={inputCls}
              placeholder='Class title'
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
            />
            <input
              className={inputCls}
              placeholder='Your name'
              value={instructorName}
              onChange={(e) => setInstructorName(e.target.value)}
            />
            {error && <p className='text -sm text-red-500'>{error.message}</p>}
            <div className='flex justify-end gap-3 mt-2'>
              <button
                type='button'
                onClick={close}
                className='px-5 py-2.5 rounded-full border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition cursor-pointer'
              >
                Cancel
              </button>
              <button
                type='submit'
                disabled={isPending}
                className='px-5 py-2.5 rounded-full bg-[#49BBBD] text-white font-medium hover:bg-[#38999A] transition cursor-pointer disabled::opacity-60'
              >
                {isPending ? 'Creating...' : 'Continue'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
