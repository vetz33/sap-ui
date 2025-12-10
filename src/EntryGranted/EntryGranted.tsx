import useAutoTheme from "../hooks/useAutoTheme";

type EntryGrantedData = {
    image1: string;
    image2: string;
    big_plate: string;
    small_plate: string;
    balance: string;
    warning: string;
};
export default function EntryGranted({
    data,
}: {
    data: EntryGrantedData | null;
}) {
    const isDarkMode = useAutoTheme();
    // const splitSmallPlate = (plate: string) => {
    //     if (!plate || plate.length < 4) return { first: "00", second: "00" };

    //     const cleanPlate = plate.replace(/\s/g, ""); // Remove any spaces
    //     const first = cleanPlate.substring(0, 2);
    //     const second = cleanPlate.substring(2, 4);

    //     return { first, second };
    // };

    // const smallPlate = splitSmallPlate(data?.small_plate || "0229");
    return (
        <div className="absolute left-[60px] right-[60px] top-[180px] bottom-36 mx-auto">
            <div className="flex justify-center h-[calc(100vh-330px)] items-start gap-16">
                <div className="w-fit h-full grid grid-rows-2 gap-5 rounded-2xl">
                    <div className="w-[700px] flex flex-col bg-black rounded-2xl overflow-hidden">
                        <p className="text-white text-center p-2">
                            Gambar Pos Masuk
                        </p>
                        <img
                            src={data?.image1 ?? "/images/car-with-person.jpg"}
                            alt="car-in"
                            className="w-full aspect-[4/3] object-cover"
                        />
                    </div>

                    <div className="w-[700px] flex flex-col bg-black rounded-2xl overflow-hidden">
                        <p className="text-white text-center p-2">
                            Gambar Pos Keluar
                        </p>
                        <img
                            src={data?.image2 ?? "/images/car-with-person.jpg"}
                            alt="car-out"
                            className="w-full aspect-[4/3] object-cover"
                        />
                    </div>
                </div>
                <div className="flex flex-1 h-full justify-center items-start gap-16">
                    <div className="flex flex-col gap-10 items-center">
                        <p
                            className={`text-[#2E2E2E] ${
                                isDarkMode && "text-white"
                            } text-6xl leading-20 text-center font-bold`}
                        >
                            SILAKAN MASUK
                        </p>
                        <div className="w-full flex flex-col gap-10">
                            <div className="flex flex-col gap-2.5">
                                <p
                                    className={`font-bold ${
                                        isDarkMode && "text-white"
                                    } text-[#2E2E2E] text-2xl`}
                                >
                                    Nomor Polisi Kendaraan:
                                </p>
                                <div className="w-full bg-black p-2.5 rounded-2xl">
                                    <div className="border border-white flex flex-col justify-center items-center px-[30px] pb-2.5 rounded-2xl">
                                        <p className="text-[100px] text-white font-bold">
                                            {data?.big_plate || "B 1223 GKJ"}
                                        </p>
                                        {/* <p className="text-3xl text-white font-bold">
                                            {smallPlate.first}{" "}
                                            {smallPlate.second}
                                        </p> */}
                                    </div>
                                </div>
                            </div>
                            <div
                                className={`flex flex-col ${
                                    isDarkMode && "text-white"
                                } text-[#2E2E2E] gap-2.5`}
                            >
                                <p className="font-bold text-2xl">Saldo:</p>
                                <p className="text-6xl font-bold">
                                    {Number(data?.balance).toLocaleString(
                                        "id-ID",
                                        {
                                            style: "currency",
                                            currency: "IDR",
                                            minimumFractionDigits: 0,
                                            maximumFractionDigits: 0,
                                        }
                                    ) || 0}
                                </p>
                            </div>
                        </div>
                        <div className="flex justify-start w-full">
                            {" "}
                            {data?.warning && (
                                <p className="text-3xl font-bold text-[#E51E1E]">
                                    {data.warning
                                        ? data.warning
                                        : "Mohon maaf, saldo anda sudah rendah. Jangan lupa untuk top up kartu anda."}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
