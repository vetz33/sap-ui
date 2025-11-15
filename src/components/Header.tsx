import useAutoTheme from "../hooks/useAutoTheme";

type ConfigData = {
    name: string;
} | null;

export default function Header({ data }: { data?: ConfigData }) {
    const isDarkMode = useAutoTheme();

    const name = data?.name ?? "";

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
                {name}
            </p>
        </div>
    );
}
