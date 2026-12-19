import { LayoutDashboard, Users, ShieldCheck, Settings } from "lucide-react";

import { Dashboard as Layout } from "@/templates/Dashboard";
import { HOME_PATHS } from "@/constants/paths";
const CATEGORY = "administrator";
const BASE = HOME_PATHS[CATEGORY];
const ITEMS = [
  [BASE, "Overview", LayoutDashboard],
  [BASE + "/employees", "Employees", Users],
  [BASE + "/roles", "Roles & permissions", ShieldCheck],
  [BASE + "/settings", "Settings", Settings],
];
export default { category: CATEGORY, items: ITEMS, Layout };
