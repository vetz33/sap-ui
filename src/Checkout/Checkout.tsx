import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function Checkout() {
    return (
        <div className="w-full max-w-[1920px] mx-auto relative">
            <img
                src="/images/bg-welcome.jpg"
                alt="background"
                className="object-cover w-full h-screen"
            />
            <div className="inset-0 absolute flex flex-col justify-start items-center px-10 gap-10">
                <Navbar />
                <div className="flex justify-center items-start gap-16">
                    <div className="min-w-[700px] flex flex-col gap-5 items-center">
                        <div className="w-full flex flex-col bg-black rounded-2xl">
                            <p className="text-white text-center p-2">
                                Gambar Pos Masuk
                            </p>
                            <div className="">
                                <img
                                    src="/images/car-example.jpg"
                                    alt="car-in"
                                    className="w-full object-cover h-[250px] rounded-br-2xl rounded-bl-2xl"
                                />
                            </div>
                        </div>
                        <div className="w-full flex flex-col bg-black rounded-2xl">
                            <p className="text-white text-center p-2">
                                Gambar Pos Keluar
                            </p>
                            <div className="">
                                <img
                                    src="/images/car-with-person.jpg"
                                    alt="car-in"
                                    className="w-full object-cover h-[250px] rounded-br-2xl rounded-bl-2xl"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="max-w-[400px] h-fit flex flex-col gap-5 items-center">
                        <div className="flex flex-col">
                            <div className="bg-black rounded-tr-2xl rounded-tl-2xl">
                                {" "}
                                <p className="text-white text-center p-2 text-2xl">
                                    Detail Parkir
                                </p>
                            </div>
                            <div className="bg-white px-10 pt-5 pb-5 flex flex-col gap-10 min-w-[400px] rounded-br-2xl rounded-bl-2xl">
                                <div className="flex flex-col gap-4">
                                    <div className="flex flex-col text-xl gap-2.5">
                                        <label className="font-bold">
                                            POS:
                                        </label>
                                        <p>PKO P1</p>
                                    </div>
                                    <div className="flex flex-col text-xl gap-2.5">
                                        <label className="font-bold">
                                            NOMOR PLAT:
                                        </label>
                                        <p>B 1223 GKJ</p>
                                    </div>
                                    <div className="flex flex-col text-xl gap-2.5">
                                        <label className="font-bold">
                                            MASUK:
                                        </label>
                                        <p>25/07/25 - 13:21</p>
                                    </div>
                                    <div className="flex flex-col text-xl gap-2.5">
                                        <label className="font-bold">
                                            KELUAR:
                                        </label>
                                        <p>25/07/25 - 16:57</p>
                                    </div>
                                    <div className="flex flex-col text-xl gap-2.5">
                                        <label className="font-bold">
                                            LAMA PARKIR:
                                        </label>
                                        <p>03:30:51</p>
                                    </div>
                                </div>
                                <div className="flex flex-col font-bold items-end gap-2.5">
                                    <label className="text-xl">
                                        TOTAL TARIF:
                                    </label>
                                    <p className="text-[40px]">RP 16.000</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="max-w-[400px] h-fit flex flex-col gap-5 items-center">
                        <div className="flex flex-col gap-[36px]">
                            <div className="bg-black rounded-tr-2xl rounded-tl-2xl">
                                {" "}
                                <p className="text-white text-center p-2 text-2xl">
                                    Pembayaran{" "}
                                    <span className="font-bold">QRIS</span>
                                </p>
                            </div>
                            <div className="bg-white px-10 pb-5 flex flex-col justify-center items-center gap-[36px] min-w-[400px] rounded-br-2xl rounded-bl-2xl">
                                <div className="flex flex-col gap-5">
                                    <div className="relative">
                                        <img
                                            src="/images/qr-code.png"
                                            alt="qr"
                                            className="aspect-square w-72"
                                        />
                                    </div>
                                    <div>
                                        <p className="font-bold text-center text-2xl">
                                            Scan untuk <br /> pembayaran
                                        </p>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2.5">
                                    <p className="text-xl">
                                        Silahkan tab kartu prepaid untuk
                                        pembayaran atau scan QRIS yang ada di
                                        layar anda.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        </div>
    );
}
