/** The programs that came out together, as tiles. */
export default function Tiles({ items, lang }) {
  return (
    <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,290px),1fr))] gap-3">
      {items.map(({ product: p, tag }) => (
        <li key={p.id}>
          <a href={p.site[lang]} style={{ background: p.ground }} className="flex items-center gap-4 rounded-[20px] p-3.5 transition hover:brightness-150">
            <img src={`/img/icon-${p.id}.webp`} alt="" width="64" height="64" loading="lazy" />
            <span className="leading-snug">
              <strong className="block text-xl font-bold">{p.name} {tag.replace(/^v/, '')}</strong>
              <span className="text-base" style={{ color: p.accent }}>{p.game}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
