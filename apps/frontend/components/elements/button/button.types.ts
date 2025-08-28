export type ButtonProps = {
  className?: string;
  variant?: 'primary' | 'secondary' | 'tertiary' | 'tertiary-white';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  disabled?: boolean;
  isLoading?: boolean;
  fullWidth?: boolean;
  onClick?: (e?: React.MouseEvent) => void;
  type?: 'button' | 'submit';
  showArrow?: boolean;
  target?: '_blank' | '_self';
  'aria-label'?: string;
  label: string;
};
