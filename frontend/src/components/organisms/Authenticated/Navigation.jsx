import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Brand, Button, Badge } from "@/components/atoms";
import { NavItem } from "@/components/molecules";
const LABELS = {
  administrator: "Administration",
  employee: "Employee workspace",
  patient: "Patient portal",
};
export function Menu({ items, category }) {
  return (
    <nav aria-label="Workspace">
      <small>{category === "patient" ? "My health" : LABELS[category]}</small>
      {items.map(([path, title, icon]) => (
        <div key={path}>
          {title === "Settings" && <small>System</small>}
          {title === "Profile" && <small>Account</small>}
          <NavItem to={path} icon={icon}>
            {title}
          </NavItem>
        </div>
      ))}
    </nav>
  );
}
export function Sidebar({ items, category }) {
  return (
    <aside>
      <Brand
        sx={{
          "@media(min-width:801px)": { fontSize: 26, paddingBottom: "28px" },
        }}
      />
      <div className="identity">
        <small>Signed in as</small>
        {category}
      </div>
      <Menu items={items} category={category} />
    </aside>
  );
}
function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <time>
      {now.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })}{" "}
      &bull;{" "}
      {now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}
    </time>
  );
}
export function Header({ user, onLogout, items }) {
  const { pathname } = useLocation();
  return (
    <header>
      <span className="crumb">
        {LABELS[user.category]} /{" "}
        {items.find(([path]) => path === pathname)?.[1]}
      </span>
      <Clock />
      <b>{user.username}</b>
      <Badge>{user.category}</Badge>
      <Button variant="text" onClick={onLogout}>
        Sign out
      </Button>
    </header>
  );
}
