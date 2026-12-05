import { useEffect, useRef } from 'react';

export interface LightboxItem {
  src: string;
  alt: string;
}

export interface LightboxState {
  items: LightboxItem[];
  index: number;
}

interface LightboxProps {
  state: LightboxState | null;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}

export function Lightbox({ state, onChangeIndex, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const items = state?.items ?? [];
  const total = items.length;
  const currentIndex =
    total > 0 ? ((state?.index ?? 0) % total + total) % total : 0;
  const current = items[currentIndex] ?? null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (current?.src) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [current?.src]);

  useEffect(() => {
    if (!current || total <= 1) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        onChangeIndex((currentIndex + 1) % total);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onChangeIndex((currentIndex - 1 + total) % total);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [current, currentIndex, total, onChangeIndex]);

  return (
    <dialog
      ref={dialogRef}
      className="lightbox on-dark"
      id="lightbox"
      aria-label="Photo"
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      onClose={onClose}
    >
      <button
        className="lightbox-close"
        type="button"
        aria-label="Close"
        onClick={onClose}
      >
        <span aria-hidden="true">&times;</span>
      </button>

      {total > 1 && (
        <button
          className="lightbox-arrow is-prev"
          type="button"
          aria-label="Previous photo"
          onClick={() => onChangeIndex((currentIndex - 1 + total) % total)}
        >
          <svg
            viewBox="0 0 24 24"
            width="28"
            height="28"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
      )}

      {current?.src && (
        <figure className="lightbox-figure">
          <img
            className="lightbox-img"
            src={current.src}
            alt={current.alt}
          />
          <figcaption className="lightbox-caption">
            <span className="lightbox-alt">{current.alt}</span>
            {total > 1 && (
              <span className="lightbox-counter">
                {currentIndex + 1} / {total}
              </span>
            )}
          </figcaption>
        </figure>
      )}

      {total > 1 && (
        <button
          className="lightbox-arrow is-next"
          type="button"
          aria-label="Next photo"
          onClick={() => onChangeIndex((currentIndex + 1) % total)}
        >
          <svg
            viewBox="0 0 24 24"
            width="28"
            height="28"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}
    </dialog>
  );
}
