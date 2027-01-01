import './art.css'

// Original illustrations drawn as SVG. They follow the light and dark theme colors.
const box = (x, y, w, h, cls = '', r = 6) => <rect className={cls} x={x} y={y} width={w} height={h} rx={r} />
const dot = (cx, cy, r, cls = '') => <circle className={cls} cx={cx} cy={cy} r={r} />
const path = (d, cls = '') => <path className={cls} d={d} />
const person = (x, y, cls = '') => <>{dot(x, y, 9, cls)}{path(`M${x - 15} ${y + 32}c0-24 30-24 30 0z`, cls)}</>

const cards = {
  'Low-code enterprise apps': <>{box(45, 14, 150, 82)}{box(58, 28, 34, 26, 'fill')}{box(148, 28, 34, 26, 'soft')}{box(103, 60, 34, 26, 'fill')}{path('M92 41h56M75 54v19h28M165 54v19h-28')}</>,
  'Legacy modernization': <>{box(20, 25, 60, 60, 'soft')}{path('M30 40h40M30 55h40M30 70h25')}{path('M95 55h45M130 45l12 10-12 10')}{box(160, 20, 60, 70, 'fill')}{path('M175 57l11 11 20-24', 'light')}</>,
  'Business systems': <>{box(95, 10, 50, 28, 'fill')}{[20, 75, 130, 185].map((x) => <g key={x}>{box(x, 70, 36, 28, 'soft')}{path(`M120 38v16H${x + 18}v16`)}</g>)}</>,
  'Reports and dashboards': <>{box(30, 12, 180, 86)}{box(48, 62, 16, 24, 'soft')}{box(72, 46, 16, 40, 'fill')}{box(96, 30, 16, 56, 'soft')}{dot(165, 55, 26, 'soft')}{path('M165 55V29a26 26 0 0 1 24 36z', 'fill')}</>,
  'SharePoint solutions': <>{path('M40 30h45l12 12h55v52H40z', 'soft')}{box(130, 20, 70, 50)}{path('M142 34h46M142 46h46M142 58h28')}{dot(182, 82, 16, 'fill')}{path('M174 82l6 6 10-12', 'light')}</>,
  'Team leadership': <>{person(120, 22, 'fill')}{person(55, 62, 'soft')}{person(185, 62, 'soft')}{path('M100 42L72 58M140 42l28 16')}</>,
  'Requirements and documentation': <>{box(75, 10, 80, 90, 'soft')}{path('M90 30h50M90 46h50M90 62h30')}{path('M140 90l30-42 14 10-30 42-16 5z', 'fill')}</>,
  'Quality assurance': <>{box(45, 14, 110, 82)}{path('M60 36l7 7 12-14M92 37h48M60 68l7 7 12-14M92 69h48')}{dot(170, 60, 24, 'soft')}{path('M187 78l20 20')}</>,
  'User training': <>{box(55, 10, 150, 66, 'soft')}{path('M75 30h80M75 46h55')}{person(40, 55, 'fill')}{path('M52 66l40-20')}</>,
  Mentoring: <>{person(70, 44, 'fill')}{person(170, 56, 'soft')}{box(92, 10, 60, 30)}{path('M106 40l-8 12 22-12M106 25h32')}</>,
}

export function CardArt({ name }) {
  if (!cards[name]) return null
  return <svg className="art card-art" viewBox="0 0 240 110" aria-hidden="true">{cards[name]}</svg>
}

export function Banner() {
  return (
    <svg className="art banner" viewBox="0 0 960 300" role="img" aria-label="Illustration of a developer workspace with code, a process flow, and a dashboard">
      {box(0, 0, 960, 300, 'backdrop', 16)}
      {box(310, 40, 340, 210, 'panel', 12)}
      {path('M310 72h340')}
      {[328, 344, 360].map((x) => <g key={x}>{dot(x, 56, 4, 'fill')}</g>)}
      {[[340, 100, 90, 'fill'], [440, 100, 130, 'soft'], [364, 128, 160, 'soft'], [364, 156, 60, 'fill'], [434, 156, 110, 'soft'], [364, 184, 120, 'soft'], [340, 212, 70, 'fill']].map(([x, y, w, c]) => <g key={`${x}-${y}`}>{box(x, y, w, 10, c, 5)}</g>)}
      {path('M280 262h400l-18 18H298z', 'fill')}
      {box(70, 50, 130, 48, 'panel')}{box(70, 130, 130, 48, 'fill')}{box(70, 210, 130, 48, 'panel')}
      {path('M135 98v32M135 178v32M200 154h110')}
      {box(720, 50, 180, 200, 'panel', 12)}
      {box(745, 150, 26, 70, 'soft')}{box(787, 110, 26, 110, 'fill')}{box(829, 130, 26, 90, 'soft')}
      {path('M745 100l42-24 42 12 30-22')}
      {path('M650 150h70')}
    </svg>
  )
}
