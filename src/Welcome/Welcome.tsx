import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function Welcome() {
    return (
        <div className="w-full max-w-[1920px] mx-auto relative">
            <img
                src="/images/bg-welcome.jpg"
                alt="background"
                className="object-cover w-full h-screen"
            />
            <div className="inset-0 absolute flex flex-col justify-start items-center px-10 gap-20">
                <Navbar />
                <div className="flex flex-col justify-center items-center gap-10">
                    <img
                        src="/images/car.png"
                        alt="car"
                        className="w-[800px] h-[350px]"
                    />
                    <div className="max-w-[1374px]">
                        <p className="text-6xl leading-20 text-center">
                            <span className="font-bold">SELAMAT DATANG.</span>{" "}
                            Silahkan tekan tombol tiket atau tempelkan kartu
                            anda.
                        </p>
                    </div>
                </div>
                <Footer />
            </div>
        </div>
    );
}
