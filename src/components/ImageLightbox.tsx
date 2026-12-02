import React, { useEffect, useRef, useState } from 'react';
import type { ProductGalleryItem, ProductItem } from '../config';
import { ArtPlaceholder } from './ArtPlaceholder';
import { CoverImage } from './CoverImage';

interface ImageLightboxProps {
  isOpen: boolean;
  item: ProductGalleryItem | null;
  product: ProductItem;
  onClose: () => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  isOpen,
  item,
  product,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setZoomed(false);
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  if (!item) return null;

  const artKind =
    item.artKind ??
    (item.kind === 'poster'
      ? 'poster'
      : item.kind === 'dish'
      ? 'dish'
      : 'page-ingredients');

  const isPoster = artKind === 'poster' && !item.src && Boolean(product.cover);

  return (
    <dialog
      ref={dialogRef}
      className="image-lightbox"
      aria-labelledby="lightbox-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
    >
      <div className="lightbox-toolbar">
        <span id="lightbox-title" className="lightbox-label">
          {item.caption}
        </span>
        <button
          type="button"
          className="lightbox-zoom-btn"
          onClick={() => setZoomed((prev) => !prev)}
        >
          {zoomed ? 'Zoom out' : 'Zoom in'}
        </button>
        <button
          type="button"
          className="dialog-close"
          onClick={onClose}
          aria-label="Close enlarged image"
        >
          ×
        </button>
      </div>

      <div className="lightbox-canvas">
        <div
          className={[
            'lightbox-media',
            isPoster ? 'is-poster' : '',
            zoomed ? 'is-zoomed' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {isPoster ? (
            <CoverImage
              product={product}
              variant="poster1080"
              alt={item.caption}
            />
          ) : (
            <ArtPlaceholder
              kind={artKind}
              src={item.src}
              product={product}
              title={item.kind === 'dish' ? item.caption : product.legacySample.title}
              stepNums={item.stepNums}
              alt={item.caption}
            />
          )}
        </div>
      </div>
    </dialog>
  );
};
