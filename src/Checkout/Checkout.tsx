import QRCode from "qrcode";
import { useEffect, useState } from "react";
import useAutoTheme from "../hooks/useAutoTheme";

type CheckoutData = {
    image1: string;
    image2: string;
    post: string;
    plate: string;
    entry_at: string;
    exit_at: string;
    duration: string;
    tariff: string;
    payment_qris: string;
};

export default function Checkout({ data }: { data: CheckoutData | null }) {
    const isDarkMode = useAutoTheme();
    const [qrCodeUrl, setQrCodeUrl] = useState<string>("");

    const formatDateTime = (dateTimeStr: string) => {
        if (!dateTimeStr) return "";

        try {
            const date = new Date(dateTimeStr);
            const day = String(date.getDate()).padStart(2, "0");
            const month = String(date.getMonth() + 1).padStart(2, "0");
            const year = String(date.getFullYear()).slice(-2);
            const hours = String(date.getHours()).padStart(2, "0");
            const minutes = String(date.getMinutes()).padStart(2, "0");
            const seconds = String(date.getSeconds()).padStart(2, "0");

            return `${day}/${month}/${year} - ${hours}:${minutes}:${seconds}`;
        } catch (error) {
            console.error("Error formatting date:", error);
            return dateTimeStr;
        }
    };

    useEffect(() => {
        const generateQRCode = async () => {
            if (data?.payment_qris) {
                try {
                    const url = await QRCode.toDataURL(data.payment_qris, {
                        width: 288,
                        margin: 2,
                        color: {
                            dark: "#000000",
                            light: "#FFFFFF",
                        },
                    });
                    setQrCodeUrl(url);
                } catch (error) {
                    console.error("Error generating QR code:", error);
                }
            }
        };

        generateQRCode();
    }, [data?.payment_qris]);

    return (
        <div className="absolute left-[60px] right-[60px] top-[180px] bottom-36 mx-auto">
            <div className="flex justify-center h-[calc(100vh-330px)] items-start gap-16">
                <div className="w-fit h-full grid grid-rows-2 gap-5 rounded-2xl">
                    <div className="w-full flex flex-col bg-black rounded-2xl overflow-hidden">
                        <p className="text-white text-center p-2">
                            Gambar Pos Masuk
                        </p>
                        <img
                            src={data?.image1 || "/images/car-example.jpg"}
                            alt="car-in"
                            className="w-full aspect-[4/3] object-cover"
                        />
                    </div>

                    <div className="w-full flex flex-col bg-black rounded-2xl overflow-hidden">
                        <p className="text-white text-center p-2">
                            Gambar Pos Keluar
                        </p>
                        <img
                            src={data?.image2 || "/images/car-with-person.jpg"}
                            alt="car-out"
                            className="w-full aspect-[4/3] object-cover"
                        />
                    </div>
                </div>
                <div className="h-full flex-1 grid grid-cols-2 gap-16 items-center">
                    <div className="flex flex-col h-full">
                        <div className="bg-black rounded-tr-2xl rounded-tl-2xl">
                            {" "}
                            <p className="text-white text-center p-2 text-2xl">
                                Detail Parkir
                            </p>
                        </div>
                        <div
                            className={`px-10 pt-5 pb-5 flex flex-col gap-10 h-full rounded-br-2xl rounded-bl-2xl ${
                                isDarkMode
                                    ? "bg-gradient-to-br from-gray-800 to-gray-900 text-gray-100"
                                    : "bg-white"
                            }`}
                        >
                            <div className="flex flex-col gap-4">
                                <div className="flex flex-col text-xl gap-2.5">
                                    <label className="font-bold">POS:</label>
                                    <p>{data?.post ?? "POST 1"}</p>
                                </div>
                                <div className="flex flex-col text-xl gap-2.5">
                                    <label className="font-bold">
                                        NOMOR PLAT:
                                    </label>
                                    <p>{data?.plate ?? "B 1234 GKH"}</p>
                                </div>
                                <div className="flex flex-col text-xl gap-2.5">
                                    <label className="font-bold">MASUK:</label>
                                    <p>
                                        {formatDateTime(data?.entry_at || "") ||
                                            "25/07/25 - 13:21"}
                                    </p>
                                </div>
                                <div className="flex flex-col text-xl gap-2.5">
                                    <label className="font-bold">KELUAR:</label>
                                    <p>
                                        {formatDateTime(data?.exit_at || "") ||
                                            "25/07/25 - 16:57"}
                                    </p>
                                </div>
                                <div className="flex flex-col text-xl gap-2.5">
                                    <label className="font-bold">
                                        LAMA PARKIR:
                                    </label>
                                    <p>{data?.duration ?? "03:30:51"}</p>
                                </div>
                            </div>
                            <div className="flex flex-col font-bold items-end gap-2.5 mt-auto">
                                <label className="text-xl">TOTAL TARIF:</label>
                                <p className="text-[40px]">
                                    {Number(data?.tariff || 0).toLocaleString(
                                        "id-ID",
                                        {
                                            style: "currency",
                                            currency: "IDR",
                                            minimumFractionDigits: 0,
                                            maximumFractionDigits: 0,
                                        },
                                    )}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col h-full">
                        <div className="bg-black rounded-tr-2xl rounded-tl-2xl">
                            {" "}
                            <p className="text-white text-center p-2 text-2xl">
                                Pembayaran{" "}
                                <span className="font-bold">QRIS</span>
                            </p>
                        </div>
                        <div
                            className={`${
                                isDarkMode
                                    ? "bg-gradient-to-br from-gray-800 to-gray-900 text-gray-100"
                                    : "bg-white"
                            } px-10 pb-10 flex flex-col justify-center items-center gap-[36px] h-full rounded-br-2xl rounded-bl-2xl`}
                        >
                            <div className="flex flex-col gap-5 my-auto">
                                <div className="relative">
                                    {qrCodeUrl && (
                                        <img
                                            src={qrCodeUrl}
                                            alt="qr"
                                            className="aspect-square w-72"
                                        />
                                    )}
                                </div>
                                <div>
                                    <p className="font-bold text-center text-2xl">
                                        Scan untuk <br /> pembayaran
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2.5 mt-auto">
                                <p className="text-xl">
                                    Silahkan tab kartu prepaid untuk pembayaran
                                    atau scan QRIS yang ada di layar anda.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
