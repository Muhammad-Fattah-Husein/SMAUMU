import Link from 'next/link';
import { useRouter } from 'next/router';
import { 
  LayoutDashboard, 
  FileCheck, 
  ShieldAlert, 
  Database, 
  Lock, 
  FileSpreadsheet, 
  Settings, 
  LogOut,
  ChevronRight,
  MessageSquareWarning
} from 'lucide-react';
import { NAV_LINKS_ADMIN } from '@/utils/constants';
import ThemeToggle from './ThemeToggle';
import BrandLogo from './BrandLogo';

export default function AdminSidebar() {
  const router = useRouter();

  const getAdminIcon = (href) => {
    switch (href) {
      case '/admin/dashboard': return <LayoutDashboard className="w-4 h-4" />;
      case '/admin/permohonan': return <FileCheck className="w-4 h-4" />;
      case '/admin/verifikasi-anomali': return <ShieldAlert className="w-4 h-4" />;
      case '/admin/pengaduan': return <MessageSquareWarning className="w-4 h-4 text-[#F43F5E]" />;
      case '/admin/master-kuota': return <Database className="w-4 h-4" />;
      case '/admin/audit-log': return <Lock className="w-4 h-4" />;
      case '/admin/export': return <FileSpreadsheet className="w-4 h-4" />;
      case '/admin/pengaturan': return <Settings className="w-4 h-4" />;
      default: return <ChevronRight className="w-4 h-4" />;
    }
  };

  return (
    <aside className="w-56 sm:w-60 bg-[#18181B] text-[#E2E8F0] flex flex-col justify-between shrink-0 min-h-[calc(100vh-4rem)] border-r border-white/10">
      <div className="p-2.5 sm:p-3 space-y-3.5">
        {/* Admin Badge */}
        <div className="p-2.5 rounded-xl bg-[#222227] border border-white/10 flex items-center gap-2.5">
          <BrandLogo className="w-9 h-9 rounded-lg" iconClassName="w-6 h-6" />
          <div className="min-w-0">
            <h4 className="font-bold text-[#E2E8F0] text-xs truncate">Disdik WIA Provinsi</h4>
            <p className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Petugas Terotorisasi
            </p>
          </div>
        </div>

        <div className="px-2.5 py-2 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-300 text-[10px] font-bold leading-snug">
          Prototype lomba, bukan situs resmi. Data contoh.
        </div>

        {/* Navigation Section */}
        <div className="space-y-0.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-2.5 mb-1.5">
            Menu Administrasi
          </p>
          {NAV_LINKS_ADMIN.map((item) => {
            const isActive = router.pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                  isActive
                    ? 'bg-gradient-to-r from-[#F97316] to-[#F43F5E] text-white shadow-md shadow-orange-500/20 font-bold'
                    : 'text-slate-400 hover:text-[#E2E8F0] hover:bg-white/5'
                }`}
              >
                <span className="w-5 flex items-center justify-center shrink-0">
                  {getAdminIcon(item.href)}
                </span>
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom Switch to Public Portal / Logout */}
      <div className="p-2.5 sm:p-3 border-t border-white/10 space-y-1.5">
        <ThemeToggle variant="admin" />
        <Link
          href="/"
          className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-[#E2E8F0] hover:bg-white/5 transition"
        >
          <span>Buka Portal Publik</span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
        </Link>
        <Link
          href="/admin/login"
          className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-rose-400 hover:bg-rose-500/15 transition"
        >
          <span className="w-5 flex items-center justify-center shrink-0">
            <LogOut className="w-4 h-4" />
          </span>
          <span>Keluar Sesi</span>
        </Link>
      </div>
    </aside>
  );
}
