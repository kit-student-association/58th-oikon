import styles from './ScreenLabel.module.css';

interface ScreenLabelProps {
  label: string;
}

export default function ScreenLabel({ label }: ScreenLabelProps) {
  return <div className={styles.screenLabel}>{label}</div>;
}
