import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import { APP_NAME } from '../../constants/config';

/** Brand mark + wordmark linking home. */
export default function Logo() {
  return (
    <Link
      to={ROUTES.HOME}
      className="flex items-center gap-2.5 font-bold text-text"
      aria-label={`${APP_NAME} home`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient shadow-soft">
        <Zap className="h-5 w-5 text-white" aria-hidden="true" fill="currentColor" />
      </span>
      <span className="text-lg tracking-tight">{APP_NAME}</span>
    </Link>
  );
}
