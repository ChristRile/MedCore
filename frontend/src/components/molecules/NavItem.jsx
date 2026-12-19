import { NavLink } from "react-router-dom";
import { Icon } from "@/components/atoms";

export default function NavItem({ to, icon, children }) {
  return (
    <NavLink end to={to}>
      <Icon symbol={icon} />
      {children}
    </NavLink>
  );
}
