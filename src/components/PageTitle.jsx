export default function PageTitle({ title, children }) {
  return (
    <div className="wrap flex flex-col gap-4.5 pt-14 pb-14">
      <h1 className="text-[clamp(2.875rem,7vw,5.5rem)] leading-none font-bold tracking-[-.035em]">{title}</h1>
      {children && <p className="max-w-[620px] text-xl text-soft">{children}</p>}
    </div>
  )
}
