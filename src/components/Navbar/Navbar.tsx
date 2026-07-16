import { Bell, Menu, Settings, UserCircle } from 'lucide-react';
import { useState } from 'react';
import { ProfileDropdown } from '../ProfileDropdown/ProfileDropdown';
import { SearchBar } from '../SearchBar/SearchBar';

interface NavbarProps {
  onToggleSidebar: () => void;
}

export function Navbar({ onToggleSidebar }: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-800 shadow-sm transition hover:bg-slate-50 lg:hidden"
            onClick={onToggleSidebar}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <SearchBar />
        </div>

        <div className="flex items-center gap-4">
          <button type="button" className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50">
            <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 inline-flex h-2.5 w-2.5 rounded-full bg-rose-500 ring-2 ring-white" />
          </button>
          <div className="hidden items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm sm:flex">
            <UserCircle className="h-6 w-6 text-slate-500" />
            <div className="text-sm">
              <p className="font-semibold text-slate-900">Jamie Taylor</p>
              <p className="text-slate-500">Product Lead</p>
            </div>
          </div>
          <button
            type="button"
            className="inline-flex h-11 items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 text-slate-700 shadow-sm transition hover:bg-slate-50"
            onClick={() => setDropdownOpen((open) => !open)}
          >
            <Settings className="h-5 w-5" />
            <span className="text-sm">Account</span>
          </button>
          {dropdownOpen ? <ProfileDropdown onClose={() => setDropdownOpen(false)} /> : null}
        </div>
      </div>
    </header>
  );
}
