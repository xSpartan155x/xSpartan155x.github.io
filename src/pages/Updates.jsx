import Tiles from '../components/Latest.jsx'
import PageTitle from '../components/PageTitle.jsx'
import { days } from '../data/updates.js'
import { GITHUB, text } from '../i18n.js'

export default function Updates({ lang }) {
  const t = text[lang].updates
  const format = new Intl.DateTimeFormat(lang === 'it' ? 'it-IT' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' })
  return (
    <>
      <PageTitle title={t.title}>{t.lead}</PageTitle>
      <div className="wrap">
        {days.map(([date, list]) => {
          const together = list.length > 2
          return (
            <section key={date} className="flex flex-wrap gap-x-12 gap-y-2 border-t border-line py-10">
              <time dateTime={date} className="flex-[0_0_200px] pt-1.5 text-muted">{format.format(new Date(date))}</time>
              <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-8">
                {together ? (
                  <div className="flex flex-col gap-3">
                    <h2 className="text-3xl leading-tight font-bold">{t.many(list.length)}</h2>
                    {list.every((r) => r.note === list[0].note) && list[0].note && <p className="text-soft">{list[0].note[lang]}</p>}
                    <div className="pt-2"><Tiles items={list} lang={lang} /></div>
                  </div>
                ) : list.map((r) => (
                  <div key={r.tag + r.product.id} className="flex flex-col gap-3">
                    <h2 className="text-3xl leading-tight font-bold">{r.product.name} {r.tag.replace(/^v/, '')}</h2>
                    <div className="flex items-start gap-4">
                      <img src={`/img/icon-${r.product.id}.webp`} alt="" width="56" height="56" loading="lazy" />
                      <p className="max-w-[600px] text-soft">{r.note?.[lang] ?? t.generic} <a href={r.url} className="link whitespace-nowrap text-white">{t.notes}</a></p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )
        })}
        <a href={GITHUB} className="link inline-block py-3 font-semibold">{t.all}</a>
      </div>
    </>
  )
}
