import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function EntryGranted() {
    return (
        <div className="w-full max-w-[1920px] mx-auto relative">
            <img
                src="/images/bg-welcome.jpg"
                alt="background"
                className="object-cover h-screen w-full"
            />
            <div className="inset-0 absolute flex flex-col justify-start items-center px-10 pb-5 gap-10">
                <Navbar />
                <div className="flex justify-center items-center gap-16">
                    <div className="min-w-[700px] flex flex-col gap-5 items-center">
                        <div className="w-full flex flex-col bg-black rounded-2xl">
                            <p className="text-white text-center p-2">
                                Gambar Pos Masuk
                            </p>
                            <div className="relative w-full">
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
                            <div className="relative w-full">
                                <img
                                    src="/images/car-with-person.jpg"
                                    alt="car-in"
                                    className="w-full object-cover h-[250px] rounded-br-2xl rounded-bl-2xl"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="max-w-[850px] flex flex-col gap-10 items-center">
                        <p className="text-[#2E2E2E] text-6xl leading-20 text-center font-bold">
                            SILAHKAN MASUK
                        </p>
                        <div className="flex flex-col gap-10">
                            <div className="flex flex-col gap-2.5">
                                <p className="font-bold text-[#2E2E2E] text-2xl">
                                    Nomor Polisi Kendaraan:
                                </p>
                                <div className="w-full bg-black p-2.5 rounded-2xl">
                                    <div className="min-w-[785px] border border-white flex flex-col justify-center items-center px-[30px] pb-2.5 rounded-2xl">
                                        <p className="text-[100px] text-white font-bold">
                                            B 1223 GKJ
                                        </p>
                                        <p className="text-3xl text-white font-bold">
                                            02 29
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col text-[#2E2E2E] gap-2.5">
                                <p className="font-bold text-2xl">Saldo:</p>
                                <p className="text-6xl font-bold">Rp 7.000</p>
                            </div>
                        </div>
                        <p className="px-5 text-3xl font-bold text-[#E51E1E]">
                            Mohon maaf, saldo anda sudah rendah. Jangan lupa
                            untuk top up kartu anda.
                        </p>
                    </div>
                </div>
                <Footer />
            </div>
        </div>
    );
}
