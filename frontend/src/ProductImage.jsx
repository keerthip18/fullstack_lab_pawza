import { useState } from 'react'

// Shows the product's photo. Without one, it draws a picture from the name.
// The name decides the shape ("iPad") and the color ("Blue").

// Longer names come first, so "Sky Blue" is found before "Blue".
const COLORS = Object.entries({
  'Night Sky': '#2e3550',
  'Star White': '#f1efe9',
  'Cloud White': '#f4f3f0',
  'Pearl White': '#f6f4ef',
  'Light Gold': '#e8d9bd',
  'Radiant Gold': '#d9b878',
  'Dark Bronze': '#5e4a3d',
  'Space Black': '#37373b',
  'Space Gray': '#6b6c70',
  'Night Blue': '#26365c',
  'Mist Blue': '#a3b9d1',
  'Sky Blue': '#bcd3e6',
  'Soft Pink': '#f3cfd0',
  Burgundy: '#6d2537',
  Glacier: '#c3d7e3',
  Lavender: '#cfc3e0',
  Midnight: '#2a313d',
  Starlight: '#ece5d8',
  Natural: '#c8bfb2',
  Indigo: '#4c5680',
  Citrus: '#d9e07c',
  Silver: '#dcdde0',
  Orange: '#f2a272',
  Purple: '#b9aed6',
  Yellow: '#f3dd7a',
  Green: '#9cc5a5',
  Blush: '#eec6c3',
  Black: '#2b2b2e',
  White: '#f8f8f8',
  Sage: '#a9b693',
  Pink: '#f0b3bc',
  Blue: '#7ea6cf',
}).sort(([a], [b]) => b.length - a.length)

const WHITE = '#fbfbfd'
const DARK = '#1d1d1f'
const GRAY = '#c9cace'

// The first match wins, so special cases come before general ones:
// "Magic Keyboard for iPad" has to be a keyboard, not an iPad.
const SHAPES = [
  [/keyboard/i, Keyboard],
  [/trackpad/i, Trackpad],
  [/mouse/i, Mouse],
  [/pencil/i, Pencil],
  [/remote/i, Remote],
  [/airtag/i, AirTag],
  [/travel case/i, TravelCase],
  [/folio/i, Folio],
  [/phone.*case/i, PhoneCase],
  [/band/i, Band],
  [/adapter/i, Adapter],
  [/charger/i, Charger],
  [/cable/i, Cable],
  [/vision/i, Headset],
  [/homepod/i, Speaker],
  [/homeview/i, HomeScreen],
  [/apple tv/i, TvBox],
  [/airpods max|beats/i, Headphones],
  [/airpods/i, Earbuds],
  [/watch/i, Watch],
  [/ipad/i, Tablet],
  [/iphone duo/i, FoldingPhone],
  [/iphone/i, Phone],
  [/macbook/i, Laptop],
  [/imac|display/i, Desktop],
  [/mac studio|mac mini/i, MiniComputer],
]

function ProductImage({ product, className = '' }) {
  // The link that failed to load, if any. A new link gets a new chance.
  const [brokenUrl, setBrokenUrl] = useState(null)
  const { product_name: name, image_url: url } = product

  if (url && url !== brokenUrl) {
    return (
      <img
        src={url}
        // Empty because the name is always written next to the picture.
        alt=""
        loading="lazy"
        // Don't tell the photo's website which page it is shown on.
        referrerPolicy="no-referrer"
        onError={() => setBrokenUrl(url)}
        // object-contain fits the whole photo in, and mix-blend-multiply lets a
        // white background blend into the gray behind it.
        className={`object-contain mix-blend-multiply ${className}`}
      />
    )
  }

  const Shape = SHAPES.find(([pattern]) => pattern.test(name))?.[1] ?? Box
  const color = COLORS.find(([colorName]) => name.endsWith(colorName))?.[1]

  return (
    // aria-hidden because the name is always written next to the picture.
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      stroke="rgb(0 0 0 / 0.18)"
      strokeWidth="1.5"
      strokeLinejoin="round"
      strokeLinecap="round"
      className={className}
    >
      <Shape name={name} color={color} />
    </svg>
  )
}

// A screen with a simple wallpaper in the color of the product.
function Screen({ x, y, width, height, radius = 4, color = '#7ea6cf' }) {
  const wave = `M${x + radius} ${y + height}h${width - radius * 2}a${radius} ${radius} 0 0 0 ${radius} -${radius}v-${height * 0.55}c-${width * 0.35} -${height * 0.2} -${width * 0.55} ${height * 0.35} -${width} ${height * 0.15}v${height * 0.4}a${radius} ${radius} 0 0 0 ${radius} ${radius}z`
  return (
    <g stroke="none">
      <rect x={x} y={y} width={width} height={height} rx={radius} fill="#e9eef6" />
      <rect x={x} y={y} width={width} height={height} rx={radius} fill={color} opacity="0.35" />
      <path d={wave} fill={color} />
      <path d={wave} fill="#fff" opacity="0.15" />
    </g>
  )
}

function Lens({ x, y, size = 8 }) {
  return (
    <>
      <circle cx={x} cy={y} r={size} fill={DARK} />
      <circle cx={x} cy={y} r={size / 2.2} fill="#3d4657" stroke="none" />
    </>
  )
}

function Phone({ name, color = GRAY }) {
  const isPro = /pro/i.test(name)
  const hasOneLens = /air|17e/i.test(name)
  return (
    <>
      {/* The front of one phone, behind the back of another. */}
      <rect x="92" y="22" width="76" height="156" rx="14" fill={DARK} />
      <Screen x={96} y={26} width={68} height={148} radius={11} color={color} />
      <rect x="119" y="31" width="22" height="6" rx="3" fill={DARK} stroke="none" />
      <rect x="34" y="22" width="78" height="156" rx="15" fill={color} />
      {isPro ? (
        <>
          <rect x="39" y="28" width="68" height="42" rx="13" fill="#fff" fillOpacity="0.14" />
          <Lens x={53} y={40} />
          <Lens x={53} y={59} />
          <Lens x={72} y={49.5} />
        </>
      ) : hasOneLens ? (
        <Lens x={52} y={41} size={9} />
      ) : (
        <>
          <rect x="41" y="29" width="24" height="44" rx="12" fill="#fff" fillOpacity="0.2" />
          <Lens x={53} y={41} />
          <Lens x={53} y={61} />
        </>
      )}
      <circle cx="73" cy="106" r="8" fill="#fff" opacity="0.3" stroke="none" />
    </>
  )
}

function FoldingPhone({ color = GRAY }) {
  return (
    <>
      <rect x="26" y="36" width="148" height="128" rx="13" fill={color} />
      <Screen x={32} y={42} width={136} height={116} radius={8} color={color} />
      <path d="M100 42v116" stroke="#fff" strokeOpacity="0.5" />
      <circle cx="152" cy="51" r="3" fill={DARK} stroke="none" />
    </>
  )
}

function PhoneCase({ color = '#e58b6b' }) {
  return (
    <>
      <rect x="58" y="20" width="84" height="160" rx="18" fill={color} />
      <rect x="67" y="29" width="28" height="48" rx="14" fill="#fff" />
      <circle cx="100" cy="112" r="20" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="3" />
      <path d="M100 138v18" stroke="#fff" strokeOpacity="0.5" strokeWidth="3" />
    </>
  )
}

function Tablet({ name, color = GRAY }) {
  // The mini is drawn smaller than the others.
  const scale = /mini/i.test(name) ? 0.78 : 1
  return (
    <g transform={`translate(${100 - 100 * scale} ${100 - 100 * scale}) scale(${scale})`}>
      <rect x="62" y="20" width="112" height="154" rx="11" fill={color} />
      <Lens x={160} y={34} size={6} />
      <rect x="28" y="28" width="116" height="154" rx="11" fill={color} />
      <rect x="31" y="31" width="110" height="148" rx="9" fill={DARK} stroke="none" />
      <Screen x={37} y={37} width={98} height={136} radius={5} color={color} />
    </g>
  )
}

function Laptop({ color = GRAY }) {
  return (
    <>
      <rect x="36" y="44" width="128" height="88" rx="8" fill={DARK} />
      <Screen x={41} y={49} width={118} height={79} radius={4} color={color} />
      <path d="M14 134h172l-5 9a6 6 0 0 1-5 3H24a6 6 0 0 1-5-3z" fill={color} />
      <path d="M82 134h36a5 5 0 0 1-5 4H87a5 5 0 0 1-5-4z" fill="#000" fillOpacity="0.15" stroke="none" />
    </>
  )
}

function Desktop({ name, color = '#dcdde0' }) {
  const isImac = /imac/i.test(name)
  return (
    <>
      <path d="M84 130h32l4 36H80z" fill={color} />
      <rect x="66" y="164" width="68" height="6" rx="3" fill={color} />
      <rect x="18" y="30" width="164" height="106" rx="7" fill={isImac ? color : DARK} />
      <Screen x={24} y={36} width={152} height={isImac ? 78 : 94} color={isImac ? color : undefined} />
    </>
  )
}

function MiniComputer({ name, color = '#dcdde0' }) {
  const height = /studio/i.test(name) ? 78 : 46
  const top = 144 - height
  return (
    <>
      <path d={`M40 ${top + 6}l14 -22h92l14 22z`} fill={color} />
      <path d={`M40 ${top + 6}l14 -22h92l14 22z`} fill="#fff" fillOpacity="0.45" />
      <rect x="38" y={top} width="124" height={height} rx="13" fill={color} />
      <rect x="54" y="122" width="5" height="11" rx="2.5" fill={DARK} stroke="none" />
      <rect x="66" y="122" width="5" height="11" rx="2.5" fill={DARK} stroke="none" />
      <circle cx="146" cy="128" r="2" fill="#fff" stroke="none" />
    </>
  )
}

function Watch({ name, color = GRAY }) {
  const isUltra = /ultra/i.test(name)
  return (
    <>
      <path d="M72 58l7-42h42l7 42zM72 142l7 42h42l7-42z" fill={isUltra ? '#e08a4c' : color} />
      <rect x="137" y="84" width="8" height="20" rx="3" fill={isUltra ? '#e08a4c' : color} />
      <rect x="56" y="48" width="84" height="104" rx={isUltra ? 20 : 27} fill={color} />
      <rect x="62" y="54" width="72" height="92" rx={isUltra ? 15 : 22} fill={DARK} stroke="none" />
      <g fill="none" strokeWidth="6">
        <circle cx="98" cy="100" r="25" stroke="#fa3e5a" strokeDasharray="120 157" />
        <circle cx="98" cy="100" r="17" stroke="#a4e838" strokeDasharray="80 107" />
        <circle cx="98" cy="100" r="9" stroke="#3fd6e0" strokeDasharray="38 57" />
      </g>
    </>
  )
}

function Band({ color = '#7ea6cf' }) {
  return (
    <>
      <rect x="62" y="18" width="32" height="164" rx="14" fill={color} />
      <rect x="106" y="18" width="32" height="164" rx="14" fill={color} />
      {[100, 116, 132, 148, 164].map((y) => (
        <ellipse key={y} cx="78" cy={y} rx="4" ry="3" fill="#000" fillOpacity="0.3" stroke="none" />
      ))}
      <circle cx="122" cy="160" r="5" fill={GRAY} />
    </>
  )
}

function Headphones({ name, color }) {
  const main = color ?? (/beats/i.test(name) ? DARK : GRAY)
  return (
    <>
      <path d="M48 112V90a52 52 0 0 1 104 0v22" fill="none" stroke="#000" strokeOpacity="0.2" strokeWidth="13" />
      <path d="M48 112V90a52 52 0 0 1 104 0v22" fill="none" stroke={main} strokeWidth="10" />
      <rect x="30" y="98" width="38" height="66" rx="18" fill={main} />
      <rect x="132" y="98" width="38" height="66" rx="18" fill={main} />
      <rect x="60" y="104" width="13" height="54" rx="6.5" fill="#000" fillOpacity="0.45" stroke="none" />
      <rect x="127" y="104" width="13" height="54" rx="6.5" fill="#000" fillOpacity="0.45" stroke="none" />
    </>
  )
}

function Earbuds() {
  return (
    <>
      <path d="M52 40a19 19 0 0 1 32 14v42a6 6 0 0 1-12 0V74a19 19 0 0 1-20-34z" fill={WHITE} />
      <path d="M148 40a19 19 0 0 0-32 14v42a6 6 0 0 0 12 0V74a19 19 0 0 0 20-34z" fill={WHITE} />
      <ellipse cx="57" cy="55" rx="5" ry="8" fill={DARK} stroke="none" />
      <ellipse cx="143" cy="55" rx="5" ry="8" fill={DARK} stroke="none" />
      <rect x="50" y="112" width="100" height="62" rx="26" fill={WHITE} />
      <path d="M50 134h100" />
      <circle cx="100" cy="148" r="2.5" fill="#6cc070" stroke="none" />
    </>
  )
}

function Speaker({ name, color = GRAY }) {
  const isMini = /mini/i.test(name)
  return isMini ? (
    <>
      <circle cx="100" cy="106" r="58" fill={color} />
      <ellipse cx="100" cy="58" rx="32" ry="9" fill={DARK} />
      <ellipse cx="100" cy="58" rx="17" ry="4" fill="#9d8df1" stroke="none" />
    </>
  ) : (
    <>
      <rect x="46" y="32" width="108" height="140" rx="42" fill={color} />
      <ellipse cx="100" cy="45" rx="38" ry="10" fill={DARK} />
      <ellipse cx="100" cy="45" rx="20" ry="5" fill="#9d8df1" stroke="none" />
    </>
  )
}

function HomeScreen() {
  return (
    <>
      <path d="M64 136h72l14 32H50z" fill={GRAY} />
      <rect x="30" y="34" width="140" height="106" rx="14" fill={WHITE} />
      <Screen x={39} y={43} width={122} height={88} radius={7} />
    </>
  )
}

function TvBox() {
  return (
    <>
      <path d="M40 96l16-28h88l16 28z" fill="#3b3b3f" />
      <rect x="38" y="92" width="124" height="44" rx="13" fill={DARK} />
      <circle cx="146" cy="122" r="2" fill="#fff" stroke="none" />
    </>
  )
}

function Headset() {
  return (
    <>
      <path d="M34 86C20 40 180 40 166 86" fill="none" stroke={GRAY} strokeWidth="15" />
      <path d="M26 92c0-20 20-24 74-24s74 4 74 24v18c0 24-16 36-38 36-20 0-22-16-36-16s-16 16-36 16c-22 0-38-12-38-36z" fill={DARK} stroke={GRAY} strokeWidth="5" />
      <path d="M40 92c4-10 30-12 60-12" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="4" />
    </>
  )
}

function TravelCase() {
  return (
    <>
      <path d="M78 58c0-26 44-26 44 0" fill="none" stroke={GRAY} strokeWidth="8" />
      <rect x="26" y="56" width="148" height="98" rx="40" fill={WHITE} />
      <path d="M27 104h146" stroke={GRAY} strokeWidth="3" />
      <rect x="92" y="98" width="16" height="12" rx="4" fill={GRAY} />
    </>
  )
}

function Keyboard({ name }) {
  const isWide = /numeric/i.test(name)
  // The ones for an iPad have a stand behind the keys.
  const isForIpad = /ipad|folio/i.test(name)
  const keys = []
  for (let row = 0; row < 4; row += 1) {
    for (let column = 0; column < 12; column += 1) {
      const step = isWide ? 13.6 : 12.4
      const left = isWide ? 19 : 26.6
      keys.push(
        <rect key={`${row}-${column}`} x={left + column * step} y={95 + row * 12} width={step - 2.4} height="9.6" rx="2" fill={isForIpad ? '#4a4a4f' : '#fff'} strokeWidth="0.8" />,
      )
    }
  }
  return (
    <>
      {isForIpad && <rect x="24" y="30" width="152" height="62" rx="8" fill="#55565b" />}
      <rect x={isWide ? 12 : 20} y="88" width={isWide ? 176 : 160} height={isForIpad ? 82 : 60} rx="8" fill={isForIpad ? DARK : '#dcdde0'} />
      {keys}
      {isForIpad && <rect x="74" y="146" width="52" height="20" rx="3" fill="#4a4a4f" />}
    </>
  )
}

function Trackpad({ color = WHITE }) {
  return (
    <>
      <rect x="26" y="50" width="148" height="106" rx="12" fill={GRAY} />
      <rect x="26" y="46" width="148" height="104" rx="12" fill={color} />
    </>
  )
}

function Mouse({ color = WHITE }) {
  return (
    <>
      <rect x="64" y="28" width="72" height="146" rx="34" fill={GRAY} />
      <rect x="66" y="26" width="68" height="142" rx="33" fill={color} />
      <circle cx="100" cy="140" r="5" fill="#808080" opacity="0.4" stroke="none" />
    </>
  )
}

function Pencil() {
  return (
    <g transform="rotate(40 100 100)">
      <path d="M92 158h16l-6 22a2 2 0 0 1-4 0z" fill={GRAY} />
      <rect x="91" y="14" width="18" height="146" rx="7" fill={WHITE} />
      <path d="M91 142h18" />
    </g>
  )
}

function Remote() {
  return (
    <>
      <rect x="76" y="18" width="48" height="164" rx="13" fill="#d4d5d9" />
      <circle cx="100" cy="56" r="17" fill={DARK} />
      <circle cx="100" cy="56" r="8" fill="#3b3b3f" />
      {[88, 106, 124].map((y) => (
        <g key={y} fill={DARK}>
          <circle cx="90" cy={y} r="6.5" />
          <circle cx="110" cy={y} r="6.5" />
        </g>
      ))}
    </>
  )
}

function AirTag({ name }) {
  // One tag, or the four of a pack.
  const tags = /4 pack/i.test(name)
    ? [
        [66, 66, 32],
        [134, 66, 32],
        [66, 134, 32],
        [134, 134, 32],
      ]
    : [[100, 100, 58]]
  return tags.map(([x, y, size]) => (
    <g key={`${x}-${y}`}>
      <circle cx={x} cy={y} r={size} fill={WHITE} />
      <circle cx={x} cy={y} r={size * 0.72} fill="#d4d5d9" />
    </g>
  ))
}

function Folio({ color = '#56647d' }) {
  return (
    <>
      <path d="M52 26h96a10 10 0 0 1 10 10v128a10 10 0 0 1-10 10H52z" fill={color} />
      <path d="M52 26l-12 10v128l12 10z" fill={color} />
      <path d="M52 26l-12 10v128l12 10z" fill="#000" fillOpacity="0.25" />
      <path d="M84 26v148M116 26v148" stroke="#000" strokeOpacity="0.25" strokeWidth="2" />
    </>
  )
}

function Adapter() {
  return (
    <>
      <path d="M84 34v26M116 34v26" stroke={GRAY} strokeWidth="9" strokeLinecap="butt" />
      <rect x="50" y="56" width="100" height="106" rx="18" fill={WHITE} />
      <rect x="86" y="140" width="28" height="9" rx="4.5" fill={DARK} stroke="none" />
    </>
  )
}

function Charger() {
  return (
    <>
      <path d="M100 118c0 60 70 10 70 62" fill="none" stroke={GRAY} strokeWidth="7" />
      <circle cx="100" cy="82" r="52" fill={GRAY} />
      <circle cx="100" cy="82" r="45" fill={WHITE} />
    </>
  )
}

function Cable() {
  return (
    <>
      <path d="M54 62c0 100 92-30 92 76" fill="none" stroke="#3b3b3f" strokeWidth="8" />
      <rect x="44" y="34" width="20" height="34" rx="5" fill={DARK} />
      <rect x="48" y="22" width="12" height="14" rx="3" fill={GRAY} />
      <rect x="136" y="132" width="20" height="34" rx="5" fill={DARK} />
      <rect x="140" y="164" width="12" height="14" rx="3" fill={GRAY} />
    </>
  )
}

// For any product that is not in SHAPES.
function Box({ color = '#d9b88f' }) {
  return (
    <>
      <path d="M100 32l64 32v72l-64 34-64-34V64z" fill={color} />
      <path d="M100 98l64-34v72l-64 34z" fill="#000" fillOpacity="0.12" />
      <path d="M36 64l64 34 64-34M100 98v72" fill="none" />
      <path d="M68 48l64 34v18" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="8" />
    </>
  )
}

export default ProductImage
