import { NavLink as RouterNavLink } from "react-router-dom";
import { ReactNode } from "react";

type Props = { to: string; children: ReactNode };

const NavLink = ({ to, children }: Props) => (
  <RouterNavLink
    to={to}
    end
    className={({ isActive }) =>
      `transition-colors hover:text-accent ${isActive ? "text-accent neon-text-glow" : ""}`
    }
  >
    {children}
  </RouterNavLink>
);

export default NavLink;
