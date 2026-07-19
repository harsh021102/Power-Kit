import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { toggleFavorite, selectIsFavorite } from '../../features/favorites/favoritesSlice';
import { cn } from '../../utils/cn';

/** Heart toggle wired to the favorites slice. */
export default function FavoriteButton({ id, className }) {
  const dispatch = useDispatch();
  const isFavorite = useSelector(selectIsFavorite(id));

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.85 }}
      aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      aria-pressed={isFavorite}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        dispatch(toggleFavorite(id));
      }}
      className={cn(
        'rounded-full p-2 transition-colors',
        isFavorite
          ? 'bg-danger/10 text-danger'
          : 'bg-surface/80 text-muted backdrop-blur hover:text-danger',
        className
      )}
    >
      <Heart className={cn('h-4 w-4', isFavorite && 'fill-current')} aria-hidden="true" />
    </motion.button>
  );
}
