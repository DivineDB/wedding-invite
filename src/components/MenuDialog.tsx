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
  { label: 'HOME', caption: 'Luxury Wedding Invites', href: '/' },
  { label: 'WORK', caption: '01 — 10 Editions', href: '/work' },
  { label: 'ALSO WORK', caption: 'Pragati & Rishab', href: '/also-work' },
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
      aria-labelledby="collection-menu-heading"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="collection-menu-sheet">
        <Header menuOpen={true} onToggleMenu={onClose} onLogoClick={onClose} />

        <div className="collection-menu-content">
          <div className="collection-menu-kicker">
            <span id="collection-menu-heading">COLLECTION INDEX</span>
            <span>DIGITAL INVITATIONS / ARCHIVE</span>
          </div>

          <nav className="collection-menu-nav" aria-label="Primary index">
            <ul>
              {MENU_ITEMS.map((item, idx) => (
                <li key={item.label}>
                  <button
                    type="button"
                    className="collection-menu-link"
                    onClick={() => handleItemClick(item)}
                  >
                    <span className="collection-menu-word" aria-label={item.label}>
                      {item.label.split('').map((char, charIdx) => (
                        <span
                          key={`${item.label}-${charIdx}`}
                          className="collection-menu-glyph"
                          style={{
                            transitionDelay: `${idx * 45 + charIdx * 24}ms`,
                          }}
                        >
                          {char}
                        </span>
                      ))}
                    </span>
                    <span className="collection-menu-caption">{item.caption}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <footer className="collection-menu-footer">
          <span>MY INVITE STUDIO · PARIS / NEW YORK</span>
          <span>EDITION ARCHIVE · 2025—2026</span>
        </footer>
      </div>
    </dialog>
  );
}

