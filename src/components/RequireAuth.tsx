import { useAuthStore } from '../store/useAuthStore';
import { useToggleWindow } from '../store/Window';

export const RequireAuth = ({ children }: { children: React.ReactNode }) => {
  const user = useAuthStore((s) => s.user);
  const { openWindow } = useToggleWindow();
  if (user) return <>{children}</>;
  return (
    <div className='mx-auto mt-32 max-w-md px-4 text-center'>
      <h2 className='font-[Poppins] text-2xl font-bold text-[#2F327D]'>Sign in required</h2>
      <p className='mt-2 text-[#696984]'>Log in to your account to continue.</p>
      <button
        type='button'
        onClick={() => openWindow('login')}
        className='mt-6 h-12 w-40 cursor-pointer rounded-full bg-[#49BBBD] font-[Poppins] text-lg font-medium text-white hover:bg-[#3EA5A6]'
      >
        Login
      </button>
    </div>
  );
};
