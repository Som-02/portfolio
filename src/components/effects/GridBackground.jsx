export default function GridBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 bg-grid-pattern bg-grid"
      style={{
        maskImage: 'radial-gradient(ellipse 60% 50% at 50% 30%, black 40%, transparent 80%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 60% 50% at 50% 30%, black 40%, transparent 80%)',
        opacity: 0.6,
      }}
    />
  )
}
