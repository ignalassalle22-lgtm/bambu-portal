import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

export default function StatCard({ label, value, change, subtitle, icon: Icon }) {
  const isPositive = change > 0
  const isNeutral = change === 0 || change == null

  return (
    <div className="bg-white/60 rounded-xl border border-hueso/50 overflow-hidden min-w-0">
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <span className="text-[10px] uppercase text-piedra font-mono leading-tight">
            {label}
          </span>
          {Icon && (
            <Icon size={14} className="text-piedra/40 shrink-0 ml-1" strokeWidth={1.5} />
          )}
        </div>
        <p className="text-base font-semibold font-mono text-tinta tracking-tight truncate leading-tight">
          {value}
        </p>
        {change != null && (
          <div className="flex items-center gap-1 mt-1.5">
            {isNeutral ? (
              <Minus size={11} className="text-piedra shrink-0" />
            ) : isPositive ? (
              <TrendingUp size={11} className="text-salvia-600 shrink-0" />
            ) : (
              <TrendingDown size={11} className="text-terracota shrink-0" />
            )}
            <span
              className={`text-xs font-mono font-medium ${
                isNeutral
                  ? 'text-piedra'
                  : isPositive
                  ? 'text-salvia-600'
                  : 'text-terracota'
              }`}
            >
              {isNeutral ? '0.00%' : `${isPositive ? '+' : ''}${change.toFixed(2)}%`}
            </span>
            {subtitle && (
              <span className="text-[10px] text-piedra">{subtitle}</span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
