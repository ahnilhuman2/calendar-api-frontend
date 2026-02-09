import { useEffect, useRef, type ReactNode } from 'react'
import styles from './Modal.module.css'

interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  header?: ReactNode
  children: ReactNode
  footer?: ReactNode
  variant?: 'center' | 'bottom-sheet'
  bodyNoPadding?: boolean
}

export function Modal({
  open,
  onClose,
  title,
  header,
  children,
  footer,
  variant = 'center',
  bodyNoPadding = false,
}: ModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose()
  }

  const isBottomSheet = variant === 'bottom-sheet'

  const overlayClassName = [
    styles.overlay,
    isBottomSheet ? styles.overlayBottomSheet : '',
  ]
    .filter(Boolean)
    .join(' ')

  const panelClassName = [
    styles.panel,
    isBottomSheet ? styles.panelBottomSheet : '',
  ]
    .filter(Boolean)
    .join(' ')

  const bodyClassName = [
    styles.body,
    bodyNoPadding ? styles.bodyNoPadding : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      className={overlayClassName}
      ref={overlayRef}
      onClick={handleOverlayClick}
    >
      <div className={panelClassName} role="dialog" aria-modal="true">
        {isBottomSheet && (
          <div className={styles.handle}>
            <div className={styles.handleBar} />
          </div>
        )}
        {header ?? (
          title && (
            <div className={styles.header}>
              <span className={styles.title}>{title}</span>
              <button
                className={styles.closeButton}
                onClick={onClose}
                aria-label="Close"
              >
                ✕
              </button>
            </div>
          )
        )}
        <div className={bodyClassName}>{children}</div>
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </div>
  )
}
