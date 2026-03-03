import useAutoTheme from "../hooks/useAutoTheme";

export default function PaymentFailedLowBalance() {
    const isDarkMode = useAutoTheme();
    return (
        <div className="w-full max-w-[1920px] m-auto relative">
            <div className="flex flex-col justify-center items-center gap-10">
                <img
                    src="/images/cross.png"
                    alt="car"
                    className="w-[250px] h-[250px]"
                />
                <div className="max-w-[1374px]">
                    <p
                        className={`text-6xl leading-20 text-center ${
                            isDarkMode && "text-white"
                        }`}
                    >
                        <span className="font-bold">MAAF,</span> Saldo anda
                        tidak cukup. Mohon untuk top up saldo.
                    </p>
                </div>
            </div>
        </div>
    );
}
