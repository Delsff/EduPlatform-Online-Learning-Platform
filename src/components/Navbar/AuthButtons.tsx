import { useQueryClient } from '@tanstack/react-query';
import { OpenWindowStore } from '../../StoreOpen/OpenWindowLogin';
import { OpenWindowStoreRegistr } from '../../StoreOpen/OpenWindowRegistation';
import { useAuthStore } from '../../store/useAuthStore';

type Variant = 'light' | 'dark';

const styles: Record<Variant, { name: string; logout: string }> = {
  dark: {
    name: 'text-white',
    logout: 'text-black bg-gray-100 hover:bg-gray-200 border-gray-200',
  },
  light: {
    name: 'text-[#2F327D]',
    logout: 'text-[#2F327D] bg-gray-100 hover:bg-gray-200 border-gray-300',
  },
};

export const AuthButtons = ({ variant = 'dark' }: { variant?: Variant }) => {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const qc = useQueryClient();

  if (!user) {
    return (
      <>
        <OpenWindowStore variant={variant} />
        <OpenWindowStoreRegistr variant={variant} />
      </>
    );
  }

  const s = styles[variant];

  return (
    <>
      <span
        className={`flex max-w-40 items-center truncate font-[Poppins] text-[17px] font-medium ${s.name}`}
        title={user.name}
      >
        {user.name}
      </span>
      <button
        type='button'
        onClick={() => {
          logout();
          qc.clear();
        }}
        className={`h-[42px] w-[130px] cursor-pointer rounded-full border font-[Poppins] text-[17px] font-medium transition-all duration-200 hover:scale-105 active:scale-95 ${s.logout}`}
      >
        Logout
      </button>
    </>
  );
};
