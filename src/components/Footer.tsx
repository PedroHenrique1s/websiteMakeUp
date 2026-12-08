import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../config'

export function Footer() {
  return (
    <footer className="gutter flex flex-col gap-5 bg-espresso py-12 text-linen lg:flex-row lg:items-end lg:justify-between lg:py-16">
      <div>
        <p className="display text-[2.5rem] lg:text-[3.5rem]">
          Isabelly <em className="text-nude">Bianchi</em>
        </p>
        <p className="label mt-3 text-linen/55">Atendimento exclusivo a domicílio</p>
      </div>
      <div className="flex items-center gap-8">
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="label text-linen/70 hover:text-linen">
          Instagram {INSTAGRAM_HANDLE}
        </a>
        <span className="label text-linen/40">© {new Date().getFullYear()}</span>
      </div>
    </footer>
  )
}
