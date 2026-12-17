import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

export default function StatCard({ label, value, change, subtitle, icon: Icon }) {
  const isPositive = change > 0
  const isNeutral = change === 0 || change == null

  return (
    <div style={{ backgroundColor: 'rgba(255,255,255,0.6)', borderRadius: 12, border: '1px solid #D7CDB6', overflow: 'hidden', minWidth: 0, padding: 16 }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
          <span style={{ fontSize: 10, textTransform: 'uppercase', color: '#8A8478', fontFamily: 'IBM Plex Mono', lineHeight: 1.2 }}>
            {label}
          </span>
          {Icon && (
            <Icon size={14} style={{ color: '#8A847866', flexShrink: 0, marginLeft: 4 }} strokeWidth={1.5} />
          )}
        </div>
        <p style={{ fontSize: 15, fontWeight: 600, fontFamily: 'IBM Plex Mono', color: '#2A2622', letterSpacing: '-0.02em', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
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
