import useAutoTheme from "../hooks/useAutoTheme";

export default function ExitWelcome() {
    const isDarkMode = useAutoTheme();
    return (
        <div className="w-full max-w-[1920px] m-auto relative">
            <div className="flex flex-col justify-center items-center gap-10">
                <img
                    src="/images/car.png"
                    alt="car"
                    className="w-[800px] h-[350px]"
                />
                <div className="max-w-[1374px]">
                    <p
                        className={`text-6xl leading-20 text-center ${
                            isDarkMode && "text-white"
                        }`}
                    >
                        <span className="font-bold">POS KELUAR.</span>{" "}
                        Silahkan scan tiket atau tempelkan kartu anda.
                    </p>
                </div>
            </div>
        </div>
    );
}
