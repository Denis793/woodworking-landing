import { useModal } from '@/shared/hooks';
import styles from './Modal.module.scss';

export function Modal() {
  const { toast, closeToast } = useModal();

  if (!toast) return null;

  return (
    <div className={`${styles.toast} ${styles[toast.type]}`}>
      <div className={styles.content}>
        <div className={styles.icon}>
          {toast.type === 'success' && '✓'}
          {toast.type === 'error' && '✕'}
          {toast.type === 'info' && 'ℹ'}
        </div>
        <p className={styles.message}>{toast.message}</p>
      </div>
      <button className={styles.close} onClick={closeToast}>
        ✕
      </button>
    </div>
  );
}
