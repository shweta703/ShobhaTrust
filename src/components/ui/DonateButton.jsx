import { Link } from 'react-router-dom';
import { HiHeart } from 'react-icons/hi';
import './DonateButton.css';

export default function DonateButton({
  to,
  label = 'Donate Now',
  size = 'md',
  className = '',
  onClick,
}) {
  const isMobile = size === 'mobile';

  return (
    <Link
      to={to}
      className={`donate-btn${isMobile ? ' donate-btn--mobile' : ''}${size === 'lg' ? ' donate-btn--lg' : ''} ${className}`.trim()}
      onClick={onClick}
    >
      {!isMobile && <span className="donate-btn__pulse" aria-hidden="true" />}
      <HiHeart
        size={isMobile ? 17 : 15}
        className={isMobile ? undefined : 'donate-btn__icon'}
        aria-hidden="true"
      />
      {label}
    </Link>
  );
}
