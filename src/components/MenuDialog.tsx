'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from './Header';

interface MenuDialogProps {
  open: boolean;
  onClose: () => void;
  onNavigateCollection: () => void;
}

interface MenuItem {
  label: string;
  caption: string;
  href: string;
}

const MENU_ITEMS: MenuItem[] = [
  { label: 'Home', caption: 'Atelier', href: '/' },
  { label: 'Collection', caption: '01 — 04', href: '/work' },
  { label: 'Live Invite', caption: 'Interactive', href: '/also-work' },
];

export function MenuDialog({
  open,
  onClose,
  onNavigateCollection,
}: MenuDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const router = useRouter();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Light-dismiss fallback for browsers lacking <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onCloseEvent = () => {
      if (open) onClose();
    };
    dialog.addEventListener('close', onCloseEvent);

    if ('closedBy' in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener('close', onCloseEvent);
    }

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);

    return () => {
      dialog.removeEventListener('close', onCloseEvent);
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, [open, onClose]);

  const handleItemClick = (item: MenuItem) => {
    if (item.href === '/work') {
      onNavigateCollection();
    }
    onClose();
    router.push(item.href);
  };

  return (
    <dialog
      ref={dialogRef}
      className="collection-menu-dialog"
      aria-label="Site navigation"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="collection-menu-sheet">
        <Header menuOpen={true} onToggleMenu={onClose} onLogoClick={onClose} />

        <div className="collection-menu-content">
          <nav className="collection-menu-nav" aria-label="Primary index">
            <ul>
              {MENU_ITEMS.map((item, idx) => (
                <li
                  key={item.label}
                  className="collection-menu-item"
                  style={{ transitionDelay: `${80 + idx * 55}ms` }}
                >
                  <button
                    type="button"
                    className="collection-menu-link"
                    onClick={() => handleItemClick(item)}
                  >
                    <span className="collection-menu-word">{item.label}</span>
                    <span className="collection-menu-caption">{item.caption}</span>
                  </button>
                </li>
              ))}
              <li
                className="collection-menu-item"
                style={{ transitionDelay: `${80 + MENU_ITEMS.length * 55}ms` }}
              >
                <a
                  href="mailto:studio@darbarinvites.com?subject=Custom%20Wedding%20Invitation%20Commission"
                  className="collection-menu-link"
                  onClick={onClose}
                >
                  <span className="collection-menu-word">Inquire</span>
                  <span className="collection-menu-caption">Commission</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </dialog>
  );
}
