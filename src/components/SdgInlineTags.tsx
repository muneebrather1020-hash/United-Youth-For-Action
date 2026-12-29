import { Link } from 'react-router-dom';
import { getSdgByNumber } from '../constants/sdgs';

export function SdgInlineTags({ sdgNumbers, max = 4 }: { sdgNumbers: number[]; max?: number }) {
  const visible = sdgNumbers.slice(0, max);
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#475569]">
      {visible.map((num) => {
        const goal = getSdgByNumber(num);
        if (!goal) return null;
        return (
          <Link
            key={num}
            to={`/sdg/${num}`}
            className="inline-flex items-center gap-1.5 hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <span
              className="inline-block w-2.5 h-2.5 rounded-[2px] shrink-0"
              style={{ backgroundColor: goal.color }}
              aria-hidden="true"
            />
            <span className="font-mono tabular-nums font-medium">SDG {num}</span>
          </Link>
        );
      })}
      {sdgNumbers.length > max && (
        <span className="font-mono tabular-nums text-[#64748B]">+{sdgNumbers.length - max}</span>
      )}
    </div>
  );
}
