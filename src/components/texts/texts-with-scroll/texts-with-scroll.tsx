import { toClassNames } from '../../../lib/others/other-utils';
import styles from './texts-with-scroll.css';

export const TextsWithScroll = ({
  className,
  texts,
}: {
  className?: string;
  texts: string[];
}) => {
  const textList = texts.map((text, index) => {
    return (
      <p
        key={index}
        className={styles.textInScroll}
      >
        {text}
      </p>
    );
  });

  return (
    <div
      className={toClassNames([
        className,
        styles.textWithScroll,
      ])}
    >
      {textList}
    </div>
  );
};
