import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function VehicleInside() {
    return (
        <div className="w-full max-w-[1920px] mx-auto relative">
            <img
                src="/images/bg-welcome.jpg"
                alt="background"
                className="object-cover h-screen"
            />
            <div className="inset-0 absolute flex flex-col justify-start items-center px-10 gap-20">
                <Navbar />
                <div className="flex justify-center items-center gap-16">
                    <div className="min-w-[700px] flex flex-col gap-5 items-center">
                        <p className="font-bold text-[40px] text-[#2E2E2E] text-center">
                            MAAF, KENDARAAN ANDA MASIH DI DALAM
                        </p>
                        <div className="flex flex-col bg-black rounded-2xl">
                            <p className="text-white text-center p-2">
                                Gambar Pos Masuk
                            </p>
                            <div>
                                <img
                                    src="/images/car-example.jpg"
                                    alt="car-in"
                                    className="object-cover rounded-br-2xl rounded-bl-2xl"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="max-w-[850px] flex flex-col gap-10 items-center">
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
                                <p className="font-bold text-2xl">
                                    Nomor Nota:
                                </p>
                                <p className="text-[40px] font-bold">
                                    1223488726100002
                                </p>
                            </div>
                            <div className="flex flex-col text-[#2E2E2E] gap-2.5">
                                <p className="font-bold text-2xl">Jam Masuk:</p>
                                <p className="text-[40px] font-bold">
                                    25-07025 09:44
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        </div>
    );
}
