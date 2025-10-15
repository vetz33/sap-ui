import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function ThankYou() {
    return (
        <div className="w-full max-w-[1920px] mx-auto relative">
            <img
                src="/images/bg-welcome.jpg"
                alt="background"
                className="object-cover h-screen w-full"
            />
            <div className="inset-0 absolute flex flex-col justify-start items-center px-10 pt-10 gap-36">
                <Navbar />
                <div className="flex justify-center items-center gap-20">
                    <div className="max-w-[460px] flex flex-col gap-10 items-center">
                        <div className="flex justify-center gap-10">
                            <div className="w-20">
                                {" "}
                                <img
                                    src="/images/seatbelt.svg"
                                    alt="seatbelt"
                                    className="object-cover"
                                />
                            </div>
                            <p className="text-3xl font-bold">
                                Jangan Lupa Gunakan Sabuk Pengaman
                            </p>
                        </div>
                        <div className="flex justify-center gap-10">
                            <div className="w-20">
                                <img
                                    src="/images/mobile.svg"
                                    alt="seatbelt"
                                    className="object-cover"
                                />
                            </div>
                            <p className="text-3xl font-bold">
                                Jangan Gunakan Telfon Genggam di jalan
                            </p>
                        </div>
                        <div className="flex justify-center gap-10">
                            <div className="w-20">
                                <img
                                    src="/images/route.svg"
                                    alt="seatbelt"
                                    className="object-cover"
                                />
                            </div>
                            <p className="text-3xl font-bold">
                                Patuhi aturan lalu lintas selama menyetir
                            </p>
                        </div>
                    </div>
                    <div className="max-w-[840px]">
                        <p className="text-8xl leading-40">
                            <span className="font-bold">TERIMA KASIH</span> Hati
                            hati di jalan!
                        </p>
                    </div>
                </div>
                <Footer />
            </div>
        </div>
    );
}
