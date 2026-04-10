import { Star } from 'lucide-react'
import { ratingScale } from '../data/questions'

const RatingInput = ({ value, onChange }) => {
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-1 sm:gap-3">
        {[1, 2, 3, 4, 5].map((rating) => {
          const active = value >= rating
          return (
            <button
              key={rating}
              type="button"
              onClick={() => onChange(rating)}
              title={ratingScale[rating]}
              className={`group flex flex-col items-center justify-center rounded-xl p-2 transition-all duration-300 ${
                active ? 'scale-110 drop-shadow-md' : 'hover:scale-105'
              }`}
            >
              <Star
                size={32}
                className={`transition-colors duration-300 ${
                  active
                    ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]'
                    : 'text-[var(--text-secondary)] opacity-50 group-hover:opacity-80 group-hover:text-amber-300 group-hover:fill-amber-300/20'
                }`}
              />
              <span
                className={`mt-2 hidden text-[10px] font-bold uppercase tracking-widest sm:block ${
                  active ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)] opacity-60'
                }`}
              >
                {ratingScale[rating]}
              </span>
            </button>
          )
        })}
      </div>
      <p className="pl-2 text-xs font-medium text-[color:color-mix(in_oklab,var(--text-primary)_60%,transparent)]">
        {value ? `Selected: ${value} / 5 - ${ratingScale[value]}` : 'Click a star to rate (1 = Poor, 5 = Excellent)'}
      </p>
    </div>
  )
}

export default RatingInput
