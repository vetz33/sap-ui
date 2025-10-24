import useAutoTheme from "../hooks/useAutoTheme";

export default function Header() {
    const isDarkMode = useAutoTheme();
    return (
        <div className="fixed top-[60px] left-[60px] right-[60px] flex justify-between items-center z-50">
            <div className="relative">
                <img
                    src="/images/sap-logo.svg"
                    alt="logo"
                    className="w-44 h-20"
                />
            </div>
            <p
                className={`text-[40px] font-medium ${
                    isDarkMode && "text-white"
                }`}
            >
                Bursa Efek Jakarta
            </p>
        </div>
    );
}
