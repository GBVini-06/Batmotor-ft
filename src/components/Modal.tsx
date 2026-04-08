import React from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  titulo: string;
  children: React.ReactNode; // Abordagem direta que nunca falha!
}

export default function Modal({ isOpen, onClose, titulo, children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in">
        <div className="bg-blue-900 px-6 py-4 flex justify-between items-center">
          <h3 className="text-white font-bold text-lg">{titulo}</h3>
          <button onClick={onClose} className="text-blue-200 hover:text-white font-bold text-2xl leading-none">
            &times;
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
}