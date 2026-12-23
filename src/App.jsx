import { useRef, useState } from 'react'
import PixelButton from './components/PixelButton'
import Journey from './components/Journey'
import ClosingNote from './components/ClosingNote'
import Soundtrack from './components/Soundtrack'
import NightSky from './components/NightSky'
import ThoughtBox from './components/ThoughtBox'

export default function App() {
  const [playing, setPlaying] = useState(false)
  const music = useRef(null)
  return (
    <>
      <Story startMusic={() => { setPlaying(true); music.current.play() }} setPlaying={setPlaying} />
      <Soundtrack ref={music} active={playing} />
    </>
  )
}

function Story({ startMusic, setPlaying }) {
  const [step, setStep] = useState('start')
  const [concern, setConcern] = useState(null)
  function restart() {
    setPlaying(false)
    setConcern(null)
    setStep('start')
  }

  function share(choice) {
    setConcern(choice)
    setStep('not-okay')
  }

  if (step === 'fine' || step === 'skip') {
    return <ClosingNote mood={step === 'fine' ? 'fine' : 'okay'} onRestart={restart} />
  }
  if (step === 'watch' || step === 'not-okay') {
    return <Journey mood={step === 'watch' ? 'okay' : 'not-okay'} concern={concern} onRestart={restart} />
  }

  return (
    <main className="relative isolate grid min-h-dvh place-items-center overflow-hidden bg-[#09091e] px-5 py-14 text-center text-[#fff3da]">
      <NightSky chatting={step !== 'start'} />
      {step === 'start' ? (
        <section className="title-screen pop-in relative">
          <div className="ornament" aria-hidden="true">&#10022;</div>
          <h1 className="game-title leading-[.82]">
            Love Is<br /><span className="text-[#ffacb8]">Always There</span>
          </h1>
          <p className="invitation">Sit by the lake with Pax64.</p>
          <PixelButton large onClick={() => { startMusic(); setStep('intro') }}><span aria-hidden="true" className="play" />Start</PixelButton>
        </section>
      ) : (
        <section key={step} className="dialog check-in pop-in relative w-full max-w-lg px-5 py-7 sm:px-9 sm:py-9">
          <p className="speaker">Pax64</p>
          {step === 'intro' ? (
            <>
              <p className="text-3xl text-[#ffb8c2]">Hi, I saved you a seat.</p>
              <h1 className="mb-7 mt-2 text-balance text-4xl sm:text-5xl leading-none">How was your day?</h1>
              <div className="mx-auto grid max-w-72 gap-3">
                <PixelButton onClick={() => setStep('fine')}>I'm fine</PixelButton>
                <PixelButton onClick={() => setStep('offer')}>It's okay</PixelButton>
                <PixelButton onClick={() => setStep('concern')}>It's not okay</PixelButton>
              </div>
            </>
          ) : step === 'concern' ? (
            <ThoughtBox onShare={share} />
          ) : (
            <>
              <p className="text-3xl text-[#ffb8c2]">Thanks for telling me.</p>
              <h1 className="mb-8 mt-3 text-balance text-4xl leading-none sm:text-5xl">Would you like to stay a little longer?</h1>
              <div className="flex justify-center gap-6">
                <PixelButton onClick={() => setStep('watch')}>Yes</PixelButton>
                <PixelButton onClick={() => setStep('skip')}>No</PixelButton>
              </div>
            </>
          )}
        </section>
      )}
    </main>
  )
}
