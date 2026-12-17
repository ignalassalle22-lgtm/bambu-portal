import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

export default function StatCard({ label, value, change, subtitle, icon: Icon }) {
  const isPositive = change > 0
  const isNeutral = change === 0 || change == null

  return (
    <div className="bg-white/60 rounded-xl p-5 border border-hueso/50 overflow-hidden">
      <div className="flex items-start justify-between mb-3">
        <span className="text-[11px] tracking-[0.12em] uppercase text-piedra font-mono leading-tight break-words">
          {label}
        </span>
        {Icon && (
          <Icon size={15} className="text-piedra/50 shrink-0 ml-2" strokeWidth={1.5} />
        )}
      </div>
      <p className="text-sm sm:text-base font-semibold font-mono text-tinta tracking-tight break-all">
        {value}
      </p>
      {change != null && (
        <div className="flex items-center gap-1 mt-2">
          {isNeutral ? (
            <Minus size={12} className="text-piedra shrink-0" />
          ) : isPositive ? (
            <TrendingUp size={12} className="text-salvia-600 shrink-0" />
          ) : (
            <TrendingDown size={12} className="text-terracota shrink-0" />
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
  )
}
