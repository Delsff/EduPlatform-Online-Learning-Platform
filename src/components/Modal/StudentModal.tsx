import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJoinClass } from '../../hooks/useClasses';
import { useAuthStore } from '../../store/useAuthStore';
import { useToggleWindow } from '../../store/Window';
import { useTotcModalStore } from '../../store/useTotcModalStore';
import { ModalShell } from './ModalShell';

export const StudentModal: React.FC = () => {
  const isOpen = useTotcModalStore((s) => s.modal === 'student');
  const close = useTotcModalStore((s) => s.close);

  return (
    <ModalShell
      open={isOpen}
      onClose={close}
      className='mx-4 w-full max-w-md rounded-2xl bg-white p-6 text-left shadow-2xl'
    >
      <StudentModalContent />
    </ModalShell>
  );
};

const StudentModalContent: React.FC = () => {
  const close = useTotcModalStore((s) => s.close);
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const { openWindow } = useToggleWindow();
  const [accessCode, setAccessCode] = useState('');
  const { mutate, error, isPending } = useJoinClass();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessCode.trim()) return;
    mutate(
      { accessCode },
      {
        onSuccess: (c) => {
          close();
          navigate(`/classes/${c.id}`);
        },
      },
    );
  };

  const cancelCls =
    'px-5 py-2.5 rounded-full border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition cursor-pointer';
  const primaryCls =
    'px-5 py-2.5 rounded-full bg-[#23BDEEE5] text-white font-medium hover:bg-[#1A9FC4] transition cursor-pointer disabled:opacity-60';

  return (
    <>
      <h3 className='mb-2 text-2xl font-bold text-[#2F327D]'>Enter Access Code</h3>
      {!user ? (
        <>
          <p className='mb-6 text-sm text-[#696984]'>To join a class, sign in to your account.</p>
          <div className='flex justify-end gap-3'>
            <button type='button' onClick={close} className={cancelCls}>
              Cancel
            </button>
            <button
              type='button'
              onClick={() => {
                close();
                openWindow('login');
              }}
              className={primaryCls}
            >
              Log in
            </button>
          </div>
        </>
      ) : (
        <>
          <p className='mb-4 text-sm text-[#696984]'>
            Type the code provided by your instructor to join the classroom.
          </p>
          <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
            <input
              type='text'
              placeholder='e.g., TOTC-8492'
              value={accessCode}
              onChange={(e) => setAccessCode(e.target.value)}
              autoComplete='off'
              autoFocus
              className='h-12 w-full rounded-xl border border-gray-300 px-4 font-medium text-gray-800 outline-none transition focus:border-[#49BBBD]'
            />
            {error && <p className='text-sm text-red-500'>{error.message}</p>}
            <div className='mt-2 flex justify-end gap-3'>
              <button type='button' onClick={close} className={cancelCls}>
                Cancel
              </button>
              <button type='submit' disabled={isPending} className={primaryCls}>
                {isPending ? 'Joining...' : 'Join Class'}
              </button>
            </div>
          </form>
        </>
      )}
    </>
  );
};
