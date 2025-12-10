import useAutoTheme from "../hooks/useAutoTheme";

type VehicleData = {
    image: string;
    big_plate: string;
    small_plate: string;
    receipt_id: string;
    entry_at: string;
} | null;

export default function VehicleInside({ data }: { data?: VehicleData }) {
    const isDarkMode = useAutoTheme();

    // Determine image source: use data image if available, otherwise fallback
    const getImageSrc = () => {
        if (!data?.image || data.image.length === 0) {
            return "/images/car-example.jpg";
        }

        // Check if image already has data URL prefix
        if (data.image.startsWith("data:")) {
            return data.image;
        }

        // Add data URL prefix if not present
        return `data:image/jpeg;base64,${data.image}`;
    };

    const imageSrc = getImageSrc();
    const bigPlate = data?.big_plate ?? "B 1 SAP";
    // const smallPlate = data?.small_plate ?? "00 00";
    const receiptId = data?.receipt_id ?? "<No Receipt Id Given>";
    const entryAt = data?.entry_at ?? "<No Date Given>";

    return (
        <div className="absolute left-[60px] right-[60px] top-[180px] bottom-36 mx-auto flex">
            <div className="flex w-full my-auto gap-16">
                <div className="flex flex-col gap-5 items-center">
                    <p
                        className={`font-bold text-[40px] ${
                            isDarkMode && "text-white"
                        } text-[#2E2E2E] text-center`}
                    >
                        MAAF, KENDARAAN
                        <br />
                        ANDA MASIH DI DALAM
                    </p>
                    <div className="flex flex-col bg-black rounded-2xl">
                        <p className="text-white text-center p-2">
                            Gambar Pos Masuk
                        </p>
                        <div>
                            <img
                                src={imageSrc}
                                alt="car-in"
                                className="object-cover h-[400px] aspect-[2/1] rounded-br-2xl rounded-bl-2xl"
                                onError={(e) => {
                                    console.error(
                                        "Image failed to load:",
                                        imageSrc.substring(0, 100)
                                    );
                                    e.currentTarget.src =
                                        "/images/car-example.jpg";
                                }}
                            />
                        </div>
                    </div>
                </div>
                <div className="flex-1 flex flex-col gap-10">
                    <div className="flex flex-col gap-10">
                        <div className="flex flex-col gap-2.5">
                            <p
                                className={`font-bold text-[#2E2E2E] ${
                                    isDarkMode && "text-white"
                                } text-2xl`}
                            >
                                Nomor Polisi Kendaraan:
                            </p>
                            <div className="w-full bg-black p-2.5 rounded-2xl">
                                <div className="border border-white flex flex-col justify-center items-center px-[30px] pb-2.5 rounded-2xl">
                                    <p className="text-[100px] text-white font-bold">
                                        {bigPlate}
                                    </p>
                                    {/* <p className="text-3xl text-white font-bold">
                                        {smallPlate}
                                    </p> */}
                                </div>
                            </div>
                        </div>
                        <div
                            className={`flex flex-col ${
                                isDarkMode && "text-white"
                            } text-[#2E2E2E] gap-2.5`}
                        >
                            <p className="font-bold text-2xl">Nomor Nota:</p>
                            <p className="text-[40px] font-bold">{receiptId}</p>
                        </div>
                        <div
                            className={`flex flex-col ${
                                isDarkMode && "text-white"
                            } text-[#2E2E2E] gap-2.5`}
                        >
                            <p className="font-bold text-2xl">Jam Masuk:</p>
                            <p className="text-[40px] font-bold">{entryAt}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
