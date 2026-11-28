import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { calculateBagSubtotal, type BagItem } from '../utils/catalog';
import { CoverArt } from './CoverArt';
import { ArrowIcon, SteamingPotIcon } from './Icons';

interface BagDrawerProps {
  isOpen: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckoutPreview: () => void;
}

export const BagDrawer: React.FC<BagDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCheckoutPreview,
}) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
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

  const handleBrowseShelf = () => {
    onClose();
    navigate('/#shelf');
    setTimeout(() => {
      document.getElementById('shelf')?.scrollIntoView({ behavior: 'smooth' });
    }, 30);
  };

  const subtotal = calculateBagSubtotal(items);

  return (
    <dialog
      ref={dialogRef}
      className="bag-drawer"
      aria-labelledby="bag-drawer-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
    >
      <div className="bag-drawer-header">
        <h2 id="bag-drawer-title">Your bag</h2>
        <button
          type="button"
          className="dialog-close"
          onClick={onClose}
          aria-label="Close bag"
        >
          ×
        </button>
      </div>

      <div className="bag-drawer-body">
        {items.length === 0 ? (
          <div className="bag-drawer-empty">
            <SteamingPotIcon />
            <h3>Your bag is empty. The shelf is not.</h3>
            <button
              type="button"
              className="btn"
              onClick={handleBrowseShelf}
            >
              <span>Browse the shelf</span>
              <ArrowIcon />
            </button>
          </div>
        ) : (
          <ul className="bag-line-items">
            {items.map((item) => (
              <li key={item.id} className="bag-line-item">
                <div className="bag-item-thumb">
                  <CoverArt
                    title={item.title}
                    recipes={item.recipes}
                    plateVariant={item.plateVariant}
                    coverSrc={item.coverSrc}
                    decorative
                  />
                </div>
                <div className="bag-item-details">
                  <div className="bag-item-top">
                    <span className="bag-item-title">{item.title}</span>
                    <span className="bag-item-price">${item.price * item.quantity}</span>
                  </div>
                  <div className="bag-item-actions">
                    <button
                      type="button"
                      className="qty-btn"
                      aria-label={`Decrease quantity of ${item.title}`}
                      onClick={() => onUpdateQuantity(item.id, -1)}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      className="qty-btn"
                      aria-label={`Increase quantity of ${item.title}`}
                      onClick={() => onUpdateQuantity(item.id, 1)}
                    >
                      +
                    </button>
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => onRemoveItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {items.length > 0 ? (
        <div className="bag-drawer-footer">
          <div className="bag-subtotal-row">
            <span>Subtotal</span>
            <strong>${subtotal}</strong>
          </div>
          <button
            type="button"
            className="btn wide"
            onClick={onCheckoutPreview}
          >
            Checkout (preview)
          </button>
        </div>
      ) : null}
    </dialog>
  );
};
