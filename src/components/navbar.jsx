import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { NavLink, Link } from 'react-router-dom'
import clsx from 'clsx'
import Search from './searchbar'
import logo from "../assets/logo.png"

const navigation = [
  { name: 'Discover', href: '/', end: true },
  { name: 'Movies', href: '/movie' },
  { name: 'Drama & film', href: '/drama' },
  { name: 'Anime', href: '/anime' },
]

const desktopLinkClass = ({ isActive }) => clsx(
  'nav-link py-2 text-sm transition-colors',
  isActive ? 'text-[var(--accent)] font-semibold' : 'text-[var(--muted)] hover:text-[var(--text)]',
)

const mobileLinkClass = ({ isActive }) => clsx(
  'text-left px-4 py-2.5 text-sm rounded-full',
  isActive ? 'bg-white/12 text-[var(--accent)] font-semibold' : 'text-[var(--muted)]',
)

export default function Navbar() {
  return (
    <Disclosure as="nav" className="glass-nav sticky top-0 z-50 w-full">
      {({ open }) => (
        <>
          <div className="page-shell page-gutter">
            <div className="flex sm:grid sm:grid-cols-[1fr_auto_1fr] min-h-[76px] items-center gap-4">
              <Link to="/" className="shrink-0 sm:justify-self-start" aria-label="CineVault home">
                <img src={logo} alt="CineVault" className="h-9 w-auto" />
              </Link>

              <div className="hidden sm:flex items-center gap-7 sm:justify-self-center">
                {navigation.map((item) => (
                  <NavLink key={item.name} to={item.href} end={item.end} className={desktopLinkClass}>
                    {item.name}
                  </NavLink>
                ))}
              </div>

              <div className="flex items-center gap-2 ml-auto sm:ml-0 sm:justify-self-end w-full sm:w-auto">
                <div className="catalog-search relative w-full sm:w-64">
                  <Search />
                </div>
                <div className="sm:hidden">
                  <DisclosureButton aria-label={open ? 'Close navigation' : 'Open navigation'} className="inline-flex w-11 h-11 items-center justify-center text-[var(--text)] border border-white/15 rounded-full bg-white/5">
                    {open ? <XMarkIcon className="h-5 w-5" aria-hidden="true" /> : <Bars3Icon className="h-5 w-5" aria-hidden="true" />}
                  </DisclosureButton>
                </div>
              </div>
            </div>
          </div>

          <DisclosurePanel transition className="sm:hidden origin-top border-t border-white/10 px-4 py-3 transition duration-200 ease-out data-[closed]:-translate-y-2 data-[closed]:opacity-0">
            <div className="grid gap-1">
              {navigation.map((item) => (
                <DisclosureButton key={item.name} as={NavLink} end={item.end} to={item.href} className={mobileLinkClass}>
                  {item.name}
                </DisclosureButton>
              ))}
            </div>
          </DisclosurePanel>
        </>
      )}
    </Disclosure>
  )
}
