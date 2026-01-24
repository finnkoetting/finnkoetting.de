"use client";

import React, { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ThemeToggle() {
    const [theme, setTheme] = useState<"light" | "dark">(() => {
        try {
            const stored = localStorage.getItem("theme");
            if (stored === "dark" || stored === "light") return stored;
            return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
        } catch {
            return "light";
        }
    });

    useEffect(() => {
        try {
            document.documentElement.classList.toggle("dark", theme === "dark");
        } catch {}
    }, [theme]);

    const toggle = () => {
        const next = theme === "dark" ? "light" : "dark";
        setTheme(next);
        document.documentElement.classList.toggle("dark", next === "dark");
        try {
            localStorage.setItem("theme", next);
        } catch {}
    };

    return (
        <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme" className="cursor-pointer">
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
    );
}
