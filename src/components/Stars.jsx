import Icon from './Icon';

export default function Stars({ rating, reviews, size = 'sm' }) {
  const full = Math.round(rating);
  return (
    <span className="flex items-center gap-1.5">
      <span className="flex">
        {[1, 2, 3, 4, 5].map((i) => (
          <Icon
            key={i}
            name="star"
            filled={i <= full}
            strokeWidth={1.4}
            className={`${size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} ${i <= full ? 'text-amber-400' : 'text-navy-200'}`}
          />
        ))}
      </span>
      {reviews != null && (
        <span className="text-[11px] font-bold text-navy-400">
          {rating.toFixed(1)} <span className="font-semibold">({reviews})</span>
        </span>
      )}
    </span>
  );
}
