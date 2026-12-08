import type { UiLang } from "@/lib/i18n";
import { localePath } from "@/lib/locale";
import "./bench.css";

export { geist, geistMono } from "./fonts";

/** Every "Leaderboard" link opens the board on the leaderboard page. */
export const lbHref = (lang: UiLang) => `${localePath(lang, "/leaderboard")}#board`;
