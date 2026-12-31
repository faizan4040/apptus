import { useState } from 'react'
import '../components/design/design.css'
import HeroStudio from '../components/design/HeroStudio'
import CaseStudy from '../components/design/CaseStudy'
import SketchToScreen from '../components/design/SketchToScreen'
import UxTest from '../components/design/UxTest'
import Help from '../components/design/Help'
import Gems from '../components/design/Gems'
import Services from '../components/design/Services'
import Brief from '../components/design/Brief'
import Dock from '../components/design/Dock'
import { FONTS, LIME, inkOn, onBlack } from '../components/design/data'

// The colour and font picked in the hero are used by the whole page.
export default function Design() {
  const [accent, setAccent] = useState(LIME)
  const [font, setFont] = useState(0)
  const [wire, setWire] = useState(false)
  const vars = {
    '--ds-accent': accent,
    '--ds-accent-ink': inkOn(accent),
    '--ds-accent-text': onBlack(accent),
    '--ds-font': FONTS[font][1],
    '--ds-k': FONTS[font][2],
  }
  return (
    <div className={`ds ${wire ? 'is-wire' : ''}`} style={vars}>
      <HeroStudio accent={accent} setAccent={setAccent} font={font} setFont={setFont} />
      <CaseStudy />
      <SketchToScreen />
      <UxTest />
      <Help />
      <Gems />
      <Services />
      <Brief />
      <Dock wire={wire} setWire={setWire} />
    </div>
  )
}
