import styles from './modal-text.css';
import { toClassNames } from '../../../lib/others/other-utils';

export const ModalText = ({
  text,
  className,
}: {
  text: string;
  className?: string;
}) => {
  return (
    <p className={toClassNames([styles.text, className])}>
      {text}
    </p>
  );
};
