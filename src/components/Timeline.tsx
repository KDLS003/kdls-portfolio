import type { CSSProperties } from 'react'
import { milestones } from '../lib/content'

const FIRST_YEAR = 2023

// The page is built ahead of time, so "today" is the day of the latest deploy.
const today = new Date()
const lastYear = Math.max(2026, today.getUTCFullYear())
const years = Array.from({ length: lastYear - FIRST_YEAR + 1 }, (_, i) => FIRST_YEAR + i)

/** Position of a date along the axis, as a percentage. */
function position(date: Date) {
  const year = date.getUTCFullYear()
  const start = Date.UTC(year, 0, 1)
  const throughYear = (date.getTime() - start) / (Date.UTC(year + 1, 0, 1) - start)
  return ((year - FIRST_YEAR + throughYear) / years.length) * 100
}

export default function Timeline() {
  const columns = { '--years': years.length } as CSSProperties

  return (
    <div className="chart" style={columns}>
      <div className="years" aria-hidden="true">
        {years.map((year) => (
          <span key={year}>{year}</span>
        ))}
      </div>
      <ol>
        {milestones.map((item) => {
          const start = position(new Date(item.start))
          const end = item.end && position(item.end === 'present' ? today : new Date(item.end))
          const width = end ? end - start : 0
          const className = [!item.end && 'cert', start < 40 && 'label-after']
            .filter(Boolean)
            .join(' ')

          return (
            <li
              key={item.name}
              className={className || undefined}
              style={{ '--start': start.toFixed(2), '--width': width.toFixed(2) } as CSSProperties}
            >
              <span className="label">
                {item.badge ? (
                  <a href={`https://www.credly.com/badges/${item.badge}`}>{item.name}</a>
                ) : (
                  item.name
                )}{' '}
                <small>{item.when}</small>
              </span>
              <span className={item.softStart ? 'mark soft' : 'mark'} />
            </li>
          )
        })}
      </ol>
    </div>
  )
}
