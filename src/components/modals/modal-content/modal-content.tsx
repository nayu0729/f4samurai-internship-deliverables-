import { ReactNode } from 'react';
import styles from './modal-content.css';

export const ModalContent = ({
  children,
}: {
  children: ReactNode;
}) => {
  return (
    <div className={styles.content}>
      {children}
    </div>
  );
};
