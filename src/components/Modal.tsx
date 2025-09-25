import React from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 max-w-md w-full mx-4 border border-pink-200/30">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-pink-100 hover:bg-pink-200 transition-colors duration-200"
          aria-label="Tutup"
        >
          <X size={20} className="text-pink-600" />
        </button>
        
        <div className="text-center space-y-6">
          <h1 className="text-3xl font-bold text-pink-600 leading-tight">
            Happy 20th Birthday,<br />Sayang! 💕
          </h1>
          
          <div className="text-gray-700 text-sm leading-relaxed space-y-4">
            <p>
              Di usia ke-20 ini, aku bersyukur bisa berjalan bersamamu—dalam tawa, doa, dan harap yang sama.
            </p>
            <p>
              Semoga hari ini penuh kejutan manis, mimpi-mimpi yang makin dekat, dan cinta yang selalu hangat.
            </p>
            <p>
              Terima kasih sudah jadi rumah di hatiku.
            </p>
            <p className="font-semibold text-pink-600">
              Selamat ulang tahun, cintaku. ✨
            </p>
          </div>
          
          <button
            onClick={onClose}
            className="px-8 py-3 bg-gradient-to-r from-pink-400 to-pink-500 text-white rounded-2xl font-semibold hover:from-pink-500 hover:to-pink-600 transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            Buka Bukuku 📖
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;