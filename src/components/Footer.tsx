import { useEffect, useState } from "react";

export default function Footer() {
    const [time, setTime] = useState("");

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, "0");
            const minutes = String(now.getMinutes()).padStart(2, "0");
            setTime(`${hours}:${minutes}`);
        };

        updateTime();
        const interval = setInterval(updateTime, 1000 * 60);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed bottom-10 left-[60px] right-[60px] w-full flex justify-start items-start">
            <p className="font-medium text-3xl">
                Monitor 1 (Selatan) Citra 6 Area Blue Ginger - {time}
            </p>
        </div>
    );
}
