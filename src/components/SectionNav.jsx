import { NavLink } from "react-router-dom";
import { SECTIONS } from "../config.js";

export default function SectionNav() {
  return (
    <nav className="section-nav" aria-label="Sezioni">
      <ul>
        {SECTIONS.map((s) => (
          <li key={s.id}>
            <NavLink
              to={s.id === "home" ? "/" : `/section/${s.id}`}
              end={s.id === "home"}
              className={({ isActive }) => (isActive ? "nav-link is-active" : "nav-link")}
            >
              {s.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
