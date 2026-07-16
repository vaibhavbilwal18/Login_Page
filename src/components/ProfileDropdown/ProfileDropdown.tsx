import { Check, LogOut, Settings, User } from 'lucide-react';

interface ProfileDropdownProps {
  onClose: () => void;
}

export function ProfileDropdown({ onClose }: ProfileDropdownProps) {
  return (
    <div className="absolute right-4 top-24 z-40 w-72 rounded-3xl border border-slate-200 bg-white p-4 shadow-xl">
      <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-100 text-slate-600">
          <User className="h-6 w-6" />
        </div>
        <div>
          <p className="font-semibold text-slate-900">Jamie Taylor</p>
          <p className="text-sm text-slate-500">Product Lead</p>
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <button className="flex w-full items-center gap-3 rounded-3xl px-3 py-3 text-left text-sm text-slate-700 transition hover:bg-slate-50">
          <Settings className="h-4 w-4 text-slate-500" />
          Account Settings
        </button>
        <button className="flex w-full items-center gap-3 rounded-3xl px-3 py-3 text-left text-sm text-slate-700 transition hover:bg-slate-50">
          <Check className="h-4 w-4 text-slate-500" />
          Billing & Plans
        </button>
        <button className="flex w-full items-center gap-3 rounded-3xl px-3 py-3 text-left text-sm text-rose-600 transition hover:bg-rose-50" onClick={onClose}>
          <LogOut className="h-4 w-4 text-rose-600" />
          Logout
        </button>
      </div>
    </div>
  );
}
