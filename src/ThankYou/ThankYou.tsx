import useAutoTheme from "../hooks/useAutoTheme";

export default function ThankYou() {
    const isDarkMode = useAutoTheme();
    return (
        <div
            className={`w-full max-w-[1920px] m-auto relative ${
                isDarkMode && "text-white"
            }`}
        >
            <div className="flex justify-center items-center gap-20">
                <div className="max-w-[500px] flex flex-col gap-10 items-center">
                    <div className="flex items-center gap-10">
                        <img
                            src="/images/seatbelt.svg"
                            alt="seatbelt"
                            className="object-contain w-[70px]"
                        />
                        <p className="text-3xl font-bold">
                            Jangan Lupa Gunakan Sabuk Pengaman / Helm
                        </p>
                    </div>
                    <div className="flex justify-center gap-10">
                        <img
                            src="/images/mobile.svg"
                            alt="seatbelt"
                            className="object-contain w-[70px]"
                        />
                        <p className="text-3xl font-bold">
                            Jangan Gunakan Telfon Genggam di jalan
                        </p>
                    </div>
                    <div className="flex justify-center gap-10">
                        <img
                            src="/images/route.svg"
                            alt="route"
                            className="object-contain w-[70px]"
                        />
                        <p className="text-3xl font-bold">
                            Patuhi aturan lalu lintas selama menyetir
                        </p>
                    </div>
                </div>
                <div className="max-w-[840px]">
                    <p
                        className={`text-8xl leading-40 text-[#2e2e2e] ${
                            isDarkMode && "text-white"
                        }`}
                    >
                        <span className="font-bold">TERIMA KASIH</span> Hati
                        hati di jalan!
                    </p>
                </div>
            </div>
        </div>
    );
}
