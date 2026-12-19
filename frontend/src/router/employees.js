import { LayoutDashboard, UserRound } from "lucide-react";

import { Dashboard as Layout } from "@/templates/Dashboard";
import { HOME_PATHS } from "@/constants/paths";
const CATEGORY = "employee";
const BASE = HOME_PATHS[CATEGORY];
const ITEMS = [
  [BASE, "Overview", LayoutDashboard],
  [BASE + "/profile", "Profile", UserRound],
];
export default { category: CATEGORY, items: ITEMS, Layout };
