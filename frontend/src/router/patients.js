import { LayoutDashboard, UserRound } from "lucide-react";

import { PatientPortal as Layout } from "@/templates/Dashboard";
import { HOME_PATHS } from "@/constants/paths";
const CATEGORY = "patient";
const BASE = HOME_PATHS[CATEGORY];
const ITEMS = [
  [BASE, "Overview", LayoutDashboard],
  [BASE + "/profile", "Profile", UserRound],
];
export default { category: CATEGORY, items: ITEMS, Layout };
