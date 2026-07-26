import { NavLink, Outlet } from "react-router-dom";
import { staffNavbarDetails } from '../staffInfo'
import { Icon } from "@iconify/react";
import { useEffect, useRef, useState } from "react";

export const StaffNav = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [isDark, setIsDark] = useState(true);
  const [search, setSearch] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);

  const searchRef = useRef<HTMLInputElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // ⌘K / Ctrl+K jumps focus to search
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // close profile dropdown on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const filteredLinks = staffNavbarDetails.filter((link) =>
    link.title.toLowerCase().includes(search.toLowerCase())
  );

  // theme tokens — full class strings so Tailwind's scanner always picks them up
  const theme = {
    bg: isDark ? "bg-slate-950" : "bg-gray-50",
    panel: isDark ? "bg-slate-900" : "bg-white",
    panelHover: isDark ? "hover:bg-slate-800" : "hover:bg-gray-100",
    border: isDark ? "border-slate-800" : "border-gray-200",
    text: isDark ? "text-slate-200" : "text-slate-800",
    subtext: isDark ? "text-slate-400" : "text-slate-500",
    divider: isDark ? "bg-slate-800" : "bg-gray-200",
    inputBg: isDark ? "bg-slate-800/60" : "bg-gray-100",
    ring: isDark ? "ring-slate-900" : "ring-white",
  };

  return (
    <div className={`flex h-screen w-full ${theme.bg} ${theme.text} transition-colors duration-300`}>
      {/* Sidebar */}
      <aside
        className={`${isOpen ? "w-72" : "w-20"} ${theme.panel} border-r ${theme.border} flex flex-col shadow-xl transition-all duration-300 ease-in-out relative z-20`}
      >
        {/* Logo */}
        <div
          className={`h-20 flex items-center ${
            isOpen ? "justify-start px-6 gap-3" : "justify-center"
          } border-b ${theme.border}`}
        >
          <div className="h-10 w-10 shrink-0 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <Icon icon="lucide:layout-dashboard" width={20} className="text-white" />
          </div>
          {isOpen && (
            <div className="overflow-hidden">
              <h1 className="text-lg font-bold tracking-tight whitespace-nowrap">Users Panel</h1>
              <p className={`text-xs ${theme.subtext} whitespace-nowrap`}></p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 overflow-y-auto overflow-x-hidden">
          <ul className="space-y-1.5 px-3">
            {filteredLinks.map((link) => (
              <li key={link.path} className="group relative">
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `flex items-center gap-4 rounded-xl px-3.5 py-3 transition-all duration-200 ${
                      isActive
                        ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/20"
                        : `${theme.subtext} ${theme.panelHover} hover:text-white`
                    } ${!isOpen ? "justify-center" : ""}`
                  }
                >
                  <Icon icon={link.icon} width={20} className="shrink-0" />
                  {isOpen && <span className="font-medium text-sm whitespace-nowrap">{link.title}</span>}
                </NavLink>

                {/* tooltip when collapsed */}
                {!isOpen && (
                  <span className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 whitespace-nowrap rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-xl transition-opacity duration-200 group-hover:opacity-100 z-50">
                    {link.title}
                  </span>
                )}
              </li>
            ))}
            {filteredLinks.length === 0 && (
              <li className={`px-3.5 py-3 text-sm ${theme.subtext}`}>No matches found</li>
            )}
          </ul>
        </nav>

        {/* Footer */}
        <div className={`border-t ${theme.border} p-3`}>
          <button
            className={`flex items-center gap-3 w-full px-3.5 py-3 rounded-xl text-rose-400 hover:bg-rose-500 hover:text-white transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/70 ${
              !isOpen ? "justify-center" : ""
            }`}
          >
            <Icon icon="solar:logout-2-bold" width={20} className="shrink-0" />
            {isOpen && <span className="font-medium text-sm">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Right column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header
          className={`h-[60px] shrink-0 ${theme.panel} border-b ${theme.border} flex items-center justify-between gap-4 px-6 shadow-sm z-10`}
        >
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`h-10 w-10 rounded-xl flex items-center justify-center ${theme.panelHover} transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70`}
            >
              <Icon icon={isOpen ? "lucide:x" : "lucide:menu"} width={20} />
            </button>

            <div className="relative hidden sm:block">
              <Icon
                icon="lucide:search"
                width={18}
                className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${theme.subtext}`}
              />
              <input
                ref={searchRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className={`w-72 rounded-xl border ${theme.border} ${theme.inputBg} py-2.5 pl-10 pr-16 text-sm outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all duration-200`}
              />
              <kbd
                className={`absolute right-3 top-1/2 -translate-y-1/2 rounded-md border ${theme.border} px-1.5 py-0.5 text-[10px] font-medium ${theme.subtext}`}
              >
                ⌘K
              </kbd>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Theme toggle */}
            <button
              onClick={() => setIsDark(!isDark)}
              className={`h-10 w-10 rounded-xl flex items-center justify-center ${theme.panelHover} transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70`}
            >
              <Icon icon={isDark ? "lucide:sun" : "lucide:moon"} width={19} />
            </button>

            {/* Notifications */}
            <button
              className={`relative h-10 w-10 rounded-xl flex items-center justify-center ${theme.panelHover} transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70`}
            >
              <Icon icon="lucide:bell" width={19} />
              <span className={`absolute top-2 right-2 h-2 w-2 rounded-full bg-amber-400 ring-2 ${theme.ring}`} />
            </button>

            <div className={`h-8 w-px ${theme.divider} mx-1`} />

            {/* Profile */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className={`flex items-center gap-2.5 rounded-xl pl-1.5 pr-3 py-1.5 ${theme.panelHover} transition-colors duration-200`}
              >
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-sm font-bold text-white">
                  A
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-semibold leading-tight">Admin</p>
                  <p className={`text-xs ${theme.subtext} leading-tight`}>Staff</p>
                </div>
                <Icon
                  icon="lucide:chevron-down"
                  width={16}
                  className={`${theme.subtext} transition-transform duration-200 ${profileOpen ? "rotate-180" : ""}`}
                />
              </button>

              {profileOpen && (
                <div
                  className={`absolute right-0 top-full mt-2 w-48 rounded-xl border ${theme.border} ${theme.panel} shadow-2xl overflow-hidden z-50`}
                >
                  <button className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm ${theme.panelHover} transition-colors`}>
                    <Icon icon="lucide:user" width={16} /> Profile
                  </button>
                  <button className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm ${theme.panelHover} transition-colors`}>
                    <Icon icon="lucide:settings" width={16} /> Settings
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-rose-400 hover:bg-rose-500 hover:text-white transition-colors">
                    <Icon icon="solar:logout-2-bold" width={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main content */}
        <main className={`flex-1 overflow-y-auto ${theme.bg} p-6`}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};