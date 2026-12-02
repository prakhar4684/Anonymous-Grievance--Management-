import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ShieldCheck,
  Lock,
  Menu,
  X,
  PlusCircle,
  BarChart3,
  UserCheck,
  Building2,
  LogOut,
  School,
} from 'lucide-react';
import Button from '../common/Button';
import PullCordLamp from '../common/PullCordLamp';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../utils/polymorphic';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const {
    admin,
    isAuthenticated,
    logout,
    institute,
    isInstituteAuthenticated,
    instituteLogout,
    coordinator,
    isCoordinatorAuthenticated,
    coordinatorLogout,
  } = useAuth();

  const navItems = [
    { label: 'Submit Grievance', path: '/submit', icon: PlusCircle },
    {
      label: isInstituteAuthenticated ? 'Institute Dashboard' : 'Institute Portal',
      path: isInstituteAuthenticated ? '/institute/dashboard' : '/institute/login',
      icon: School,
      activePattern: '/institute',
    },
    {
      label: isCoordinatorAuthenticated ? 'Coordinator Dashboard' : 'Coordinator Portal',
      path: isCoordinatorAuthenticated ? '/coordinator/dashboard' : '/coordinator/login',
      icon: UserCheck,
      activePattern: '/coordinator',
    },
  ];

  const isActive = (item) => {
    if (item.activePattern && location.pathname.startsWith(item.activePattern)) return true;
    if (item.path === location.pathname) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#0d1d20]/95 backdrop-blur-md border-b border-[#224248]/10 dark:border-[#44A1A4]/20 shadow-xs transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          
          {/* Logo & Brand Name */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus:outline-none"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className="w-10 h-10 rounded-xl bg-[#224248] dark:bg-[#18343b] text-white flex items-center justify-center shadow-xs group-hover:bg-[#325E6A] transition-colors border border-transparent dark:border-[#44A1A4]/30">
              <ShieldCheck className="w-5 h-5 text-[#44A1A4]" />
            </div>
            <div>
              <span className="text-base sm:text-lg font-bold tracking-tight text-[#224248] dark:text-[#d7eff1] block leading-tight">
                Anonymous Grievance
              </span>
              <span className="text-xs text-[#325E6A] dark:text-[#7fc9cf] font-medium flex items-center gap-1">
                <Lock className="w-3 h-3 text-[#FF9A00]" /> 100% Anonymous Platform
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5">
            {navItems.map((item) => {
              const active = isActive(item);
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  to={item.path}
                  className={cn(
                    'flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-colors',
                    active
                      ? 'bg-[#d7eff1] text-[#224248] dark:bg-[#1c3c43] dark:text-[#d7eff1] font-bold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#224248] dark:hover:text-[#44A1A4] hover:bg-[#f0f8f9] dark:hover:bg-[#142a2e]'
                  )}
                >
                  <Icon className={cn('w-4 h-4', active ? 'text-[#224248] dark:text-[#44A1A4]' : 'text-[#325E6A] dark:text-[#7fc9cf]')} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Area + Lamp with Thread Pull */}
          <div className="flex items-center gap-3 sm:gap-4">
            
            {/* Hanging Pull-Cord Lamp */}
            <div className="flex items-center -mt-3 sm:-mt-4">
              <PullCordLamp />
            </div>

            {/* Profile & CTA (Desktop) */}
            <div className="hidden md:flex items-center gap-3">
              {/* Institute Logged In */}
              {isInstituteAuthenticated && (
                <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-[#325E6A]/50">
                  <span className="text-xs font-semibold text-[#224248] dark:text-[#d7eff1] bg-[#d7eff1] dark:bg-[#18343b] px-2.5 py-1 rounded-lg truncate max-w-[140px]" title={institute?.name}>
                    {institute?.name || 'Institute'}
                  </span>
                  <button
                    type="button"
                    onClick={instituteLogout}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                    title="Sign Out Institute"
                    aria-label="Sign Out Institute"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Coordinator Logged In */}
              {isCoordinatorAuthenticated && (
                <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-[#325E6A]/50">
                  <span className="text-xs font-semibold text-[#224248] dark:text-[#d7eff1] bg-[#d7eff1] dark:bg-[#18343b] px-2.5 py-1 rounded-lg truncate max-w-[140px]" title={coordinator?.name}>
                    {coordinator?.name || 'Coordinator'}
                  </span>
                  <button
                    type="button"
                    onClick={coordinatorLogout}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                    title="Sign Out Coordinator"
                    aria-label="Sign Out Coordinator"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Admin Logged In */}
              {isAuthenticated && !isInstituteAuthenticated && !isCoordinatorAuthenticated && (
                <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-[#325E6A]/50">
                  <span className="text-xs font-semibold text-[#224248] dark:text-[#d7eff1] bg-[#d7eff1] dark:bg-[#18343b] px-2.5 py-1 rounded-lg">
                    {admin?.name || 'Admin'}
                  </span>
                  <button
                    type="button"
                    onClick={logout}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                    title="Sign Out Admin"
                    aria-label="Sign Out Admin"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              )}

              <Button
                as={Link}
                to="/submit"
                variant="primary"
                size="sm"
                leftIcon={PlusCircle}
                className="dark:bg-[#1c3c43] dark:hover:bg-[#254f58] dark:text-[#d7eff1]"
              >
                New Complaint
              </Button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex md:hidden items-center">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-[#224248] dark:text-[#d7eff1] hover:bg-[#f0f8f9] dark:hover:bg-[#142a2e] focus:outline-none"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 dark:border-[#325E6A]/40 bg-white dark:bg-[#0d1d20] px-4 pt-2 pb-5 space-y-2 animate-in slide-in-from-top-2">
          {navItems.map((item) => {
            const active = isActive(item);
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-colors',
                  active
                    ? 'bg-[#d7eff1] text-[#224248] dark:bg-[#1c3c43] dark:text-[#d7eff1] font-bold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#224248] dark:hover:text-[#44A1A4] hover:bg-[#f0f8f9] dark:hover:bg-[#142a2e]'
                )}
              >
                <Icon className={cn('w-5 h-5', active ? 'text-[#224248] dark:text-[#44A1A4]' : 'text-[#325E6A] dark:text-[#7fc9cf]')} />
                {item.label}
              </Link>
            );
          })}

          {/* Active Profile Info (Mobile) */}
          {isInstituteAuthenticated && (
            <div className="pt-2 border-t border-slate-100 dark:border-[#325E6A]/30 flex items-center justify-between px-2">
              <span className="text-xs font-semibold text-[#224248] dark:text-[#d7eff1]">
                Institute: {institute?.name}
              </span>
              <button
                type="button"
                onClick={() => {
                  instituteLogout();
                  setMobileMenuOpen(false);
                }}
                className="text-xs text-rose-600 dark:text-rose-400 font-bold hover:underline flex items-center gap-1"
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out
              </button>
            </div>
          )}

          {isCoordinatorAuthenticated && (
            <div className="pt-2 border-t border-slate-100 dark:border-[#325E6A]/30 flex items-center justify-between px-2">
              <span className="text-xs font-semibold text-[#224248] dark:text-[#d7eff1]">
                Coordinator: {coordinator?.name}
              </span>
              <button
                type="button"
                onClick={() => {
                  coordinatorLogout();
                  setMobileMenuOpen(false);
                }}
                className="text-xs text-rose-600 dark:text-rose-400 font-bold hover:underline flex items-center gap-1"
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out
              </button>
            </div>
          )}

          <div className="pt-3 border-t border-slate-100 dark:border-[#325E6A]/30">
            <Button
              as={Link}
              to="/submit"
              variant="accent"
              size="md"
              leftIcon={PlusCircle}
              className="w-full justify-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Submit Anonymous Complaint
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
