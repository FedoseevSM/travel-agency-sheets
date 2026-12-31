// Modal.jsx
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export const GalleryModal = ({ open, onClose, currentImageIndex, images, title, handlePrevImage, handleNextImage }) => {
  useEffect(() => {
    if (!open) return;

    const onEsc = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onEsc);

    // блокируем прокрутку фона, пока открыта модалка
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onEsc);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
    <button
      onClick={onClose}
      className="absolute top-4 right-4 p-2 text-white hover:text-ocean-light transition-colors"
      aria-label="Закрыть"
    >
      <X className="h-8 w-8" />
    </button>

    <button
      onClick={handlePrevImage}
      className="absolute left-4 top-1/2 -translate-y-1/2 p-2 text-white hover:text-ocean-light transition-colors"
      aria-label="Предыдущее фото"
    >
      <ChevronLeft className="h-12 w-12" />
    </button>

    <img
      src={images[currentImageIndex]}
      alt={`${title} - фото ${currentImageIndex + 1}`}
      className="max-h-[90vh] max-w-[90vw] object-contain"
    />

    <button
      onClick={handleNextImage}
      className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-white hover:text-ocean-light transition-colors"
      aria-label="Следующее фото"
    >
      <ChevronRight className="h-12 w-12" />
    </button>

    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/50 rounded-full text-white">
      {currentImageIndex + 1} / {images.length}
    </div>
  </div>,
    document.body
  );
}
