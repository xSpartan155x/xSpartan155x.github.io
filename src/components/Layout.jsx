import { useEffect, useRef, useState } from 'react'
import { GITHUB, KOFI, paths, text } from '../i18n.js'

const pages = ['products', 'updates', 'faq', 'about']

function Header({ page, lang }) {
  const t = text[lang]
  const other = lang === 'it' ? 'en' : 'it'
  const [open, setOpen] = useState(false)
  const dialog = useRef(null)
  useEffect(() => {
    if (open) dialog.current.showModal()
    else dialog.current.close()
  }, [open])
  const pill = 'inline-flex min-h-11 items-center rounded-full font-semibold text-base'
  return (
    <header className="wrap relative z-10 flex items-center justify-between gap-4 py-4.5">
      <a href="#main" className="sr-only focus:not-sr-only">{t.skip}</a>
      <a href={paths.home[lang]} className="py-2 text-xl font-bold">Spartan Tools</a>
      <nav aria-label={t.pages} className="hidden gap-7 text-base font-semibold min-[860px]:flex">
        {pages.map((p) => (
          <a key={p} href={paths[p][lang]} aria-current={p === page ? 'page' : undefined} className="py-2.5 decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline">{t.nav[p]}</a>
        ))}
      </nav>
      <div className="flex items-center gap-2.5">
        <a href={GITHUB} className="mr-2 hidden py-2.5 text-base font-semibold hover:underline min-[860px]:block">GitHub</a>
        <a href={KOFI} className={`${pill} bg-white px-5 text-ink max-[859px]:hidden`}>{t.coffee}</a>
        <a href={(paths[page] ?? paths.home)[other]} hrefLang={other} lang={other} aria-label={t.otherLangLabel} className={`${pill} min-w-13 justify-center bg-[#323940]/75`}>{t.otherLang}</a>
        <button type="button" onClick={() => setOpen(true)} className={`${pill} bg-white px-4.5 text-ink min-[860px]:hidden`}>{t.menu}</button>
      </div>
      <dialog ref={dialog} onClose={() => setOpen(false)} aria-label={t.menu} className="m-0 h-dvh max-h-none w-full max-w-none bg-ink px-4 pt-4.5 pb-8 text-white">
        <div className="flex h-full flex-col">
          <div className="mb-9 flex items-center justify-between">
            <span className="text-xl font-bold">Spartan Tools</span>
            <button type="button" onClick={() => setOpen(false)} className={`${pill} bg-white px-4.5 text-ink`}>{t.close}</button>
          </div>
          <nav aria-label={t.menu} className="flex flex-1 flex-col">
            {['home', ...pages].map((p) => <a key={p} href={paths[p][lang]} aria-current={p === page ? 'page' : undefined} className="py-3 text-[2.125rem] leading-tight font-bold">{t.nav[p]}</a>)}
          </nav>
          <div className="flex flex-wrap gap-3 pt-6">
            <a href={KOFI} className="btn bg-white text-ink">{t.coffee}</a>
            <a href={GITHUB} className="btn bg-line">GitHub</a>
          </div>
        </div>
      </dialog>
    </header>
  )
}

function Footer({ lang }) {
  const t = text[lang]
  return (
    <footer className="wrap flex flex-col gap-8 pt-16 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
        <p className="max-w-[560px] flex-[1_1_300px] text-2xl leading-snug font-semibold">{t.footer.made}</p>
        <a href={KOFI} className="btn bg-white text-ink">{t.coffee}</a>
      </div>
      <div className="flex flex-wrap gap-x-7 text-base">
        {pages.map((p) => <a key={p} href={paths[p][lang]} className="link py-2.5">{t.nav[p]}</a>)}
        <a href={GITHUB} className="link py-2.5">GitHub</a>
        <a href={KOFI} className="link py-2.5">Ko-fi</a>
      </div>
      <p className="max-w-[760px] text-[15px] text-muted">{t.footer.legal}</p>
    </footer>
  )
}

/** `cover`: the page starts with a full-screen picture and the header sits on top of it. */
export default function Layout({ page, lang, cover, children }) {
  return (
    <>
      <div className={cover ? 'absolute inset-x-0 top-0 z-10' : ''}><Header page={page} lang={lang} /></div>
      <main id="main">{children}</main>
      {page !== 'notFound' && <Footer lang={lang} />}
    </>
  )
}
