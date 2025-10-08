import styles from './modal-heading.css';

export const ModalHeading = ({
  title,
}: {
  title: string;
}) => {
  return (
    <h1 className={styles.heading}>{title}</h1>
  );
};
