import { useCallback, useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { ThemeContext, type Theme } from "./themeContext";

// Keep in sync with the inline script in index.html
const STORAGE_KEY = "theme";
const DEFAULT_THEME: Theme = "light";
const DARK_QUERY = "(prefers-color-scheme: dark)";

function readStoredTheme(): Theme {
    try {
        return (localStorage.getItem(STORAGE_KEY) as Theme | null) ?? DEFAULT_THEME;
    } catch {
        return DEFAULT_THEME;
    }
}

function applyTheme(theme: Theme) {
    const resolved =
        theme === "system" ? (window.matchMedia(DARK_QUERY).matches ? "dark" : "light") : theme;
    const root = document.documentElement;

    // Disable transitions while switching so every element changes at once
    const style = document.createElement("style");
    style.appendChild(document.createTextNode("*,*::before,*::after{transition:none!important}"));
    document.head.appendChild(style);

    root.classList.remove("light", "dark");
    root.classList.add(resolved);
    root.style.colorScheme = resolved;

    // Force a restyle before transitions are enabled again
    window.getComputedStyle(document.body);
    setTimeout(() => style.remove(), 1);
}

export default function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setThemeState] = useState<Theme>(readStoredTheme);

    const setTheme = useCallback((next: Theme) => {
        setThemeState(next);
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch {
            // storage can be unavailable (e.g. blocked site data)
        }
    }, []);

    useLayoutEffect(() => {
        applyTheme(theme);
    }, [theme]);

    // Follow the OS preference while the theme is "system"
    useEffect(() => {
        if (theme !== "system") return;
        const media = window.matchMedia(DARK_QUERY);
        const handleChange = () => applyTheme("system");
        media.addEventListener("change", handleChange);
        return () => media.removeEventListener("change", handleChange);
    }, [theme]);

    // Sync the theme across tabs
    useEffect(() => {
        const handleStorage = (e: StorageEvent) => {
            if (e.key === STORAGE_KEY) setThemeState(readStoredTheme());
        };
        window.addEventListener("storage", handleStorage);
        return () => window.removeEventListener("storage", handleStorage);
    }, []);

    return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}
