import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

export default function StatCard({ label, value, change, subtitle, icon: Icon }) {
  const isPositive = change > 0
  const isNeutral = change === 0 || change == null

  return (
    <div className="bg-white/60 rounded-2xl p-5 border border-hueso/50">
      <div className="flex items-start justify-between mb-3">
        <span className="text-[10px] tracking-[0.22em] uppercase text-piedra font-mono">
          {label}
        </span>
        {Icon && (
          <Icon size={18} className="text-piedra" strokeWidth={1.5} />
        )}
      </div>
      <p className="text-2xl font-semibold font-mono text-tinta tracking-tight">
        {value}
      </p>
      {change != null && (
        <div className="flex items-center gap-1.5 mt-2">
          {isNeutral ? (
            <Minus size={14} className="text-piedra" />
          ) : isPositive ? (
            <TrendingUp size={14} className="text-salvia-600" />
          ) : (
            <TrendingDown size={14} className="text-terracota" />
          )}
          <span
            className={`text-sm font-mono font-medium ${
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
            <span className="text-xs text-piedra ml-1">{subtitle}</span>
          )}
        </div>
      )}
    </div>
  )
}
