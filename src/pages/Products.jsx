import PageTitle from '../components/PageTitle.jsx'
import { products } from '../data/products.js'
import { text } from '../i18n.js'

export default function Products({ lang }) {
  const t = text[lang].products
  return (
    <>
      <PageTitle title={t.title}>{t.lead}</PageTitle>
      {products.map((p, i) => (
        <section key={p.id} id={p.id} style={{ background: p.ground }}>
          <div className="wrap flex flex-wrap items-center gap-x-14 gap-y-8 py-16">
            <img src={`/img/shot-${p.id}-${lang}.webp`} alt={`${t.shot} ${p.name}`} width="1200" height="750" loading={i ? 'lazy' : 'eager'} className="aspect-[8/5] h-auto min-w-0 flex-[1.7_1_340px] rounded-2xl object-cover" />
            <div className="flex flex-[1_1_320px] flex-col gap-3">
              <p className="font-semibold" style={{ color: p.accent }}>{p.game}</p>
              <h2 className={`band-size ${p.title}`}>{p.name}</h2>
              <p className="text-[#d6dcdf]">{p.text[lang]}</p>
              <p className="text-base text-[#a9b3b8]">{p.linux ? `${t.both}, ${p.disk} GB ${t.disk}, ${p.ram} GB ${t.ram}` : 'Windows'}</p>
              <div className="flex flex-wrap gap-3 pt-2.5">
                <a href={p.site[lang]} className="btn text-ink" style={{ background: p.accent }}>{t.site}</a>
                <a href={p.download[lang]} className="btn bg-white/13 font-semibold">{t.download}</a>
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  )
}
