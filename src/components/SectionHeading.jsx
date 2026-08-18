import { Link } from 'react-router-dom';
import Icon from './Icon';

export default function SectionHeading({ eyebrow, title, text, action, align = 'left', light = false }) {
  const centered = align === 'center';
  return (
    <div className={`mb-8 flex flex-col gap-4 sm:mb-10 ${centered ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between'}`}>
      <div className={centered ? 'max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && (
          <span className={`eyebrow ${light ? 'text-crimson-400' : ''}`}>
            <span className="h-[2px] w-6 rounded-full bg-current" />
            {eyebrow}
          </span>
        )}
        <h2 className={`mt-3 h-section ${light ? 'text-white' : ''}`}>{title}</h2>
        {text && (
          <p className={`mt-3 text-[15px] font-medium leading-relaxed ${light ? 'text-navy-200' : 'text-navy-500'}`}>{text}</p>
        )}
      </div>
      {action && (
        <Link
          to={action.to}
          className={`group inline-flex shrink-0 items-center gap-2 rounded-full border-2 px-5 py-2.5 text-[12.5px] font-extrabold uppercase tracking-wide transition-all
            ${light
              ? 'border-white/30 text-white hover:border-white hover:bg-white/10'
              : 'border-navy-200 text-navy-800 hover:border-crimson-600 hover:bg-crimson-600 hover:text-white'}`}
        >
          {action.label}
          <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
