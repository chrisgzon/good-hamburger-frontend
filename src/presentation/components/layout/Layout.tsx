import { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import "./Layout.scss";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="layout">
      <header className="layout__header">
        <p className="layout__brand">Good Hamburger</p>
        <nav className="layout__nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `layout__link${isActive ? " layout__link--active" : ""}`}
          >
            New order
          </NavLink>
          <NavLink
            to="/orders"
            className={({ isActive }) => `layout__link${isActive ? " layout__link--active" : ""}`}
          >
            Order history
          </NavLink>
        </nav>
      </header>
      <main className="layout__main">{children}</main>
    </div>
  );
}
