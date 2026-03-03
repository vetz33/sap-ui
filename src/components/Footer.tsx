import { useEffect, useState } from "react";
import useAutoTheme from "../hooks/useAutoTheme";

type ConfigData = {
    pos_name: string;
} | null;

export default function Footer({ data }: { data?: ConfigData }) {
    const [time, setTime] = useState("");
    const isDarkMode = useAutoTheme();

    const pos_name = data?.pos_name ?? "";

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, "0");
            const minutes = String(now.getMinutes()).padStart(2, "0");
            const seconds = String(now.getSeconds()).padStart(2, "0");
            setTime(`${hours}:${minutes}:${seconds}`);
        };

        updateTime();
        const interval = setInterval(updateTime, 1000 * 60);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed bottom-10 left-[60px] right-[60px] w-full flex justify-start items-start">
            <p className={`${isDarkMode && "text-white"} font-medium text-3xl`}>
                {pos_name} - {time}
            </p>
        </div>
    );
}
