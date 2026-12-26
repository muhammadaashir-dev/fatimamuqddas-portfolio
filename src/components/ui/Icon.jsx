import { iconMap } from '../../lib/iconMap';

export default function Icon({ name, className = 'h-5 w-5', strokeWidth = 1.8, ...rest }) {
  const Component = iconMap[name] ?? iconMap['flask-conical'];
  return <Component className={className} strokeWidth={strokeWidth} aria-hidden="true" {...rest} />;
}
