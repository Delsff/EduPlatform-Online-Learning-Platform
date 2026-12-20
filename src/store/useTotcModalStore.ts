import { create } from 'zustand';

type ModalType = 'instructor' | 'student' | null;

interface TotcModalState {
  modal: ModalType;
  open: (modal: Exclude<ModalType, null>) => void;
  close: () => void;
}

export const useTotcModalStore = create<TotcModalState>((set) => ({
  modal: null,
  open: (modal) => set({ modal }),
  close: () => set({ modal: null }),
}));
