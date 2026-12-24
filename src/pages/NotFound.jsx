import { paths, text } from '../i18n.js'

export default function NotFound({ lang }) {
  const t = text[lang].notFound
  return (
    <section className="relative flex min-h-svh flex-col justify-end overflow-hidden pt-24">
      <img src="/img/bg-apex.webp" alt="" className="absolute inset-0 size-full object-cover object-[54%_30%]" />
      <div aria-hidden="true" className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgb(8 10 12 / .5) 0%, transparent 25%, rgb(8 10 12 / .3) 50%, rgb(8 10 12 / .9) 100%)' }} />
      <div className="wrap relative flex flex-col items-start gap-3.5 pb-16">
        <h1 className="title-apex hero-size max-w-[820px]">{t.title}</h1>
        <p className="max-w-[520px] text-xl text-[#e6eaed]">{t.lead}</p>
        <a href={paths.home[lang]} className="btn mt-2 bg-[#cfe08a] text-ink">{t.back}</a>
      </div>
    </section>
  )
}
