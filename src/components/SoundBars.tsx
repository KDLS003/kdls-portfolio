const COUNT = 200
const HEIGHT = 330
const BURST = { from: 97, to: 109 }

// A fixed seed keeps the drawing the same on every build.
function buildBars() {
  let seed = 7
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647

  return Array.from({ length: COUNT }, (_, i) => {
    const burst = i >= BURST.from && i <= BURST.to
    const swell = 0.35 + 0.65 * Math.abs(Math.sin(i / 11) * Math.sin(i / 29 + 1))
    const height = burst
      ? 90 + (150 + random() * 70) * Math.sin(((i - BURST.from + 1) / 14) * Math.PI)
      : 6 + random() * 74 * swell
    return { x: i * 8 + 1, height: Number(height.toFixed(1)), burst }
  })
}

const bars = buildBars()

export default function SoundBars() {
  return (
    <svg
      viewBox={`0 0 ${COUNT * 8} ${HEIGHT}`}
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="Sound levels, with one tall blue burst standing out"
    >
      {bars.map((bar) => (
        <rect
          key={bar.x}
          x={bar.x}
          y={(HEIGHT - bar.height).toFixed(1)}
          width="4"
          height={bar.height}
          className={bar.burst ? 'burst' : undefined}
        />
      ))}
    </svg>
  )
}
