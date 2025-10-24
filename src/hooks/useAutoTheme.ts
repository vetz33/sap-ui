import { useState, useEffect } from "react";

export default function useAutoTheme() {
    const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

    useEffect(() => {
        const checkTime = () => {
            const now = new Date();
            const hour = new Date(
                now.toLocaleString("en-US", { timeZone: "Asia/Jakarta" })
            ).getHours();

            setIsDarkMode(hour < 6 || hour >= 18);
        };

        checkTime();
        const intervalId = setInterval(checkTime, 60 * 1000);
        return () => clearInterval(intervalId);
    }, []);

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [isDarkMode]);
    return isDarkMode;
}
