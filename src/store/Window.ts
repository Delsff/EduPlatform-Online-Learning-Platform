import { create } from 'zustand';

export type FormType = 'login' | 'registr';

type ToggleData = {
  isOpen: boolean;
  activeForms: FormType;
  openWindow: (form: FormType) => void;
  closeWindow: () => void;
};

export const useToggleWindow = create<ToggleData>((set) => ({
  isOpen: false,
  activeForms: 'login',
  openWindow: (form) => set({ isOpen: true, activeForms: form }),
  closeWindow: () => set({ isOpen: false }),
}));
