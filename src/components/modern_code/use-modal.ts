import {create} from "zustand/react";
import React from "react";

type ModalType = {
  view?: React.ReactNode;
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  setView: (payload: React.ReactNode) => void;
}

export const useModal = create<ModalType>((set) => ({
  isOpen: false,
  openModal: () => set(() => ({isOpen: true})),
  closeModal: () => set(() => ({isOpen: false})),
  setView: (payload: React.ReactNode) => set(() => ({view: payload})),
}));