import PageTitle from '../components/PageTitle.jsx'
import { managers } from '../data/products.js'
import { GITHUB, text } from '../i18n.js'

export default function Faq({ lang }) {
  const t = text[lang].faq
  return (
    <>
      <PageTitle title={t.title} />
      <div className="wrap">
        {t.groups.map(([title, list], g) => (
          <section key={title} className="flex flex-wrap gap-x-14 gap-y-3 pb-14">
            <h2 className="flex-[1_1_260px] text-[2.125rem] leading-[1.15] font-bold">{title}</h2>
            <div className="min-w-0 flex-[2.4_1_320px]">
              {list.map(([q, a], i) => (
                <details key={q} open={g === 0 && i === 0} className="group border-t border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4.5 text-xl font-semibold [&::-webkit-details-marker]:hidden">
                    {q}
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"><path d="M4 7l6 6 6-6" /></svg>
                  </summary>
                  <p className="max-w-[640px] pb-5.5 text-soft">{a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
        <h2 className="mt-4 mb-6 text-[2.125rem] leading-[1.15] font-bold">{t.perGame}</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-4">
          {managers.map((p) => (
            <section key={p.id} style={{ background: p.ground }} className="flex flex-col gap-2 rounded-[20px] p-5.5">
              <img src={`/img/icon-${p.id}.webp`} alt="" width="56" height="56" loading="lazy" className="mb-1.5" />
              <p className="text-base font-semibold" style={{ color: p.accent }}>{p.name}</p>
              <h3 className="text-xl leading-snug font-bold">{p.faq[lang][0]}</h3>
              <p className="text-[#cdd4d8]">{p.faq[lang][1]}</p>
            </section>
          ))}
        </div>
        <p className="mt-12 max-w-[640px] text-soft">{t.more} <a href={GITHUB} className="link text-white">{t.moreLink}</a>{t.moreEnd}</p>
      </div>
    </>
  )
}
