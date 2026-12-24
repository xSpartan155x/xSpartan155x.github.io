import PageTitle from '../components/PageTitle.jsx'
import { products } from '../data/products.js'
import { GITHUB, paths, text } from '../i18n.js'

export default function About({ lang }) {
  const t = text[lang].about
  return (
    <>
      <PageTitle title={t.title}>{t.lead}</PageTitle>
      <div className="grid h-[420px] grid-cols-7 max-[600px]:h-[300px]">
        {products.map((p) => <img key={p.id} src={`/img/bg-${p.id}.webp`} alt={p.game} style={{ objectPosition: p.focus }} className="size-full min-w-0 object-cover" />)}
      </div>
      <div className="wrap grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-x-12 gap-y-9 py-18">
        {t.points.map(([title, body]) => (
          <section key={title}>
            <h2 className="mb-1.5 text-2xl leading-tight font-bold">{title}</h2>
            <p className="text-soft">{body}</p>
          </section>
        ))}
      </div>
      <div className="wrap flex flex-wrap gap-3">
        <a href={paths.products[lang]} className="btn bg-white text-ink">{t.see}</a>
        <a href={GITHUB} className="btn bg-line font-semibold">{t.follow}</a>
      </div>
    </>
  )
}
