import { toClassNames } from '../../../lib/others/other-utils';
import styles from './sample-button.css';

export const SampleButton = ({
  className,
  text,
  onTouch,
}: {
  className?: string;
  text: string;
  onTouch: () => void;
}) => {
  return (
    <button
      className={toClassNames([
        className,
        styles.button,
      ])}
      onTouchEnd={onTouch}
    >
      {text}
    </button>
  );
};
