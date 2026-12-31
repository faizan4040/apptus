import logos from '../../assets/images/uiux_1.gif'
import gems from '../../assets/images/uiux.gif'
import designer from '../../assets/images/designer.jpg'
import appVideo from '../../assets/videos/uiux_2.mp4'
import caseTall from '../../assets/videos/uiux_3.mp4'
import motionVideo from '../../assets/videos/uiux_4.mp4'
import caseSmall from '../../assets/videos/uiux_5.mp4'

export const media = { logos, gems, designer, appVideo, caseTall, motionVideo, caseSmall }

export const LIME = '#B7F63B'
export const SWATCHES = [
  ['Kodavvy lime', LIME],
  ['Sky', '#5CC8FF'],
  ['Coral', '#FF7A59'],
  ['Sun', '#FFD23F'],
  ['Pink', '#FF8AC4'],
]
export const FONTS = [
  ['Sans', 'inherit', 1],
  ['Serif', '"Playfair Display", Georgia, serif', 1],
  ['Mono', 'ui-monospace, Consolas, "Courier New", monospace', 0.8],
]

// Colour maths: keeps text readable whatever brand colour the visitor picks.
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const lum = (c) => {
  const [r, g, b] = c.map((v) => {
    const s = v / 255
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
export const inkOn = (hex) => (lum(rgb(hex)) > 0.18 ? '#080908' : '#FFFFFF')
export const onBlack = (hex) => {
  let c = rgb(hex)
  while ((lum(c) + 0.05) / 0.053 < 5) c = c.map((v) => Math.min(255, Math.round(v + (255 - v) * 0.12 + 1)))
  return `rgb(${c.join(',')})`
}

// Hero frames. x, y and w are percentages of the canvas; ratio is width / height.
export const FRAMES = [
  { id: 'ui', name: 'UI/UX design', ratio: 4 / 3, at: { x: 1, y: 6, w: 47 }, text: 'We craft intuitive, user-centric experiences that turn visitors into customers.', img: logos },
  { id: 'app', name: 'App design', ratio: 4 / 3, at: { x: 52, y: 6, w: 47 }, text: 'High-performance mobile app interfaces, designed with pixel-perfect precision.', video: appVideo },
  { id: 'motion', name: 'Motion design', ratio: 16 / 9, at: { x: 12, y: 54, w: 68 }, text: 'Animated product demos and brand videos that explain your idea in seconds.', video: motionVideo, sound: true },
]

export const SECTIONS = [
  ['ds-hero', 'Canvas'],
  ['ds-case', 'Case study'],
  ['ds-sketch', 'Sketch to screen'],
  ['ds-test', 'UX test'],
  ['ds-help', 'Help'],
  ['ds-gems', 'Hidden gems'],
  ['ds-services', 'Services'],
  ['ds-brief', 'Your brief'],
]

export const QUOTES = [
  { q: 'Do not go where the path may lead, go instead where there is no path and leave a trail.', a: 'Ralph Waldo Emerson', t: 'Courage' },
  { q: 'Design is not just what it looks like and feels like. Design is how it works.', a: 'Steve Jobs', t: 'Craft' },
  { q: 'The details are not the details. They make the design.', a: 'Charles Eames', t: 'Craft' },
  { q: 'Design is so simple, that’s why it is so complicated.', a: 'Paul Rand', t: 'Simplicity' },
  { q: 'Perfection is achieved, not when there is nothing more to add, but when there is nothing left to take away.', a: 'Antoine de Saint-Exupéry', t: 'Simplicity' },
  { q: 'If you can design one thing, you can design everything.', a: 'Massimo Vignelli', t: 'Courage' },
  { q: 'Good design is as little design as possible.', a: 'Dieter Rams', t: 'Simplicity' },
  { q: 'Form ever follows function.', a: 'Louis Sullivan', t: 'Craft' },
]
