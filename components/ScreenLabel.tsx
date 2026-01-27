interface ScreenLabelProps {
  label: string;
}

export default function ScreenLabel({ label }: ScreenLabelProps) {
  return <div className="screenLabel">{label}</div>;
}
