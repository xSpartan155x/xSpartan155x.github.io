import { useEffect, useState } from 'react'
import Tiles from '../components/Latest.jsx'
import { products } from '../data/products.js'
import { latest } from '../data/updates.js'
import { paths, text } from '../i18n.js'

const SECONDS = 7 // how long each game stays on screen

function Launcher({ lang }) {
  const t = text[lang].hero
  const [selected, setSelected] = useState(0)
  const [ready, setReady] = useState(false) // the other pictures load only after the first one
  const [playing, setPlaying] = useState(false)
  const [held, setHeld] = useState(false)
  useEffect(() => {
    const load = () => setReady(true)
    if (document.readyState === 'complete') load()
    else addEventListener('load', load, { once: true })
    const i = products.findIndex((p) => p.id === location.hash.slice(1))
    if (i >= 0) setSelected(i)
    if (i < 0 && !matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(true)
  }, [])
  // The games change by themselves until someone picks one. They wait while the mouse or the keyboard is on the controls.
  useEffect(() => {
    if (!playing || held || !ready) return
    const timer = setInterval(() => { if (!document.hidden) setSelected((i) => (i + 1) % products.length) }, SECONDS * 1000)
    return () => clearInterval(timer)
  }, [playing, held, ready])
  const p = products[selected]
  const hold = { onMouseEnter: () => setHeld(true), onMouseLeave: () => setHeld(false), onFocus: (e) => e.target.matches(':focus-visible') && setHeld(true), onBlur: () => setHeld(false) }
  const pick = (i) => {
    setPlaying(false)
    setSelected(i)
    history.replaceState(null, '', `#${products[i].id}`)
  }
  return (
    <section className="relative flex min-h-[max(100svh,680px)] flex-col justify-end overflow-hidden pt-24 max-[600px]:min-h-svh">
      {products.map((q, i) => (i === selected || ready) && (
        <img key={q.id} src={`/img/bg-${q.id}.webp`} alt="" fetchPriority={i === 0 ? 'high' : 'low'} style={{ objectPosition: q.focus }}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-500 motion-reduce:transition-none ${i === selected ? 'opacity-100' : 'opacity-0'}`} />
      ))}
      <div aria-hidden="true" className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgb(8 10 12 / .62) 0%, transparent 20%, rgb(8 10 12 / .25) 42%, rgb(8 10 12 / .86) 74%, #0b0d0f 100%), linear-gradient(90deg, rgb(8 10 12 / .62) 0%, transparent 62%)' }} />
      <div className="wrap relative flex flex-col gap-3.5 pb-7">
        <div aria-live={playing ? 'off' : 'polite'} className="contents">
          <h1 className="flex flex-col gap-3.5">
            <span className="text-xl font-semibold">{t.over}</span>
            <span className={`hero-size max-w-[860px] text-balance ${p.title}`}>{p.game}</span>
          </h1>
          <p className="max-w-[560px] text-xl text-[#e6eaed]">{p.short[lang]}</p>
        </div>
        <div {...hold} className="flex flex-wrap items-center gap-3 pt-2">
          <a href={p.site[lang]} className="btn text-ink" style={{ background: p.accent }}>{t.open} {p.name}</a>
          <a href={p.download[lang]} className="btn bg-[#464e56]/75 font-semibold">{t.download}</a>
          <span className="pl-1.5 text-base text-[#d3d9dd]">{p.linux ? t.both : t.win}</span>
        </div>
        <div className="flex items-end justify-between gap-4 max-[600px]:flex-col max-[600px]:items-stretch">
        <div {...hold} role="group" aria-label={t.pick} className="grid flex-1 grid-cols-[repeat(7,minmax(0,92px))] gap-[clamp(6px,1.4vw,16px)] pt-7">
          {products.map((q, i) => (
            <button key={q.id} type="button" aria-label={q.game} title={q.game} aria-pressed={i === selected} onClick={() => pick(i)}
              className={`aspect-square rounded-[27%] transition-transform hover:scale-105 motion-reduce:transition-none ${q.id === 'ets' ? 'bg-[#14192b] p-[8%]' : ''}`}
              style={i === selected ? { boxShadow: `0 0 0 3px #0b0d0f, 0 0 0 6px ${q.accent}` } : undefined}>
              <img src={`/img/icon-${q.id}.webp`} alt="" width="192" height="192" className="size-full" />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? t.pause : t.play} title={playing ? t.pause : t.play}
          className="grid size-11 shrink-0 place-items-center rounded-full bg-[#464e56]/75 transition hover:brightness-125 max-[600px]:absolute max-[600px]:right-4 max-[600px]:bottom-[6.1rem]">
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d={playing ? 'M3 2h3.5v12H3zM9.5 2H13v12H9.5z' : 'M4 2l10 6-10 6z'} /></svg>
        </button>
        </div>
      </div>
    </section>
  )
}

export default function Home({ lang }) {
  const t = text[lang]
  return (
    <>
      <Launcher lang={lang} />
      <section className="bg-panel">
        <div className="wrap flex flex-wrap items-center gap-x-18 gap-y-12 py-18">
          <div className="grid flex-[1_1_340px] grid-cols-3 items-center gap-3.5">
            {['tribe', 'spawnpoint', 'apex'].map((id) => (
              <img key={id} src={`/img/phone-${id}-${lang}.webp`} alt={`${products.find((p) => p.id === id).name} ${t.sofa.alt}`} width="488" height="1000" loading="lazy" className="h-auto w-full rounded-2xl even:mt-10" />
            ))}
          </div>
          <div className="flex flex-[1_1_320px] flex-col gap-4.5">
            <h2 className="text-[clamp(2rem,4vw,2.875rem)] leading-[1.1] font-bold">{t.sofa.title}</h2>
            {t.sofa.p.map((x) => <p key={x} className="text-soft">{x}</p>)}
          </div>
        </div>
      </section>
      <section className="wrap pt-18">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2 className="text-[clamp(2rem,4vw,2.875rem)] leading-[1.1] font-bold">{t.latest}</h2>
          <a href={paths.updates[lang]} className="link py-2.5 font-semibold">{t.allUpdates}</a>
        </div>
        <Tiles items={latest} lang={lang} />
      </section>
    </>
  )
}
