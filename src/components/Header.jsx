import { Link, NavLink } from 'react-router-dom';
import { BarChart3 } from 'lucide-react';

export default function Header() {
  const linkClass = ({ isActive }) =>
    `rounded-md px-3 py-2 text-sm font-semibold transition ${
      isActive ? 'bg-navy-50 text-navy-800' : 'text-steel-600 hover:bg-steel-100 hover:text-navy-800'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-steel-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-navy-900 text-white">
            <BarChart3 size={22} />
          </span>
          <span>
            <span className="block text-lg font-extrabold tracking-tight text-navy-900">CareerAnchor AI</span>
            <span className="block text-xs font-medium text-steel-500">Career Anchors Assessment</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 sm:flex">
          <NavLink to="/" className={linkClass}>
            Overview
          </NavLink>
          <NavLink to="/assessment" className={linkClass}>
            Assessment
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
