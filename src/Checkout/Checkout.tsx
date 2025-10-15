export default function Checkout() {
    return (
        <div className="absolute left-[60px] right-[60px] top-[180px] bottom-36 mx-auto">
            <div className="flex justify-center h-[calc(100vh-330px)] items-start gap-16">
                <div className="w-fit h-full grid grid-rows-2 gap-5 rounded-2xl">
                    <div className="w-full flex flex-col bg-black rounded-2xl overflow-hidden">
                        <p className="text-white text-center p-2">Gambar Pos Masuk</p>
                        <img
                            src="/images/car-example.jpg"
                            alt="car-in"
                            className="w-full aspect-[2] object-cover"
                        />
                    </div>

                    <div className="w-full flex flex-col bg-black rounded-2xl overflow-hidden">
                        <p className="text-white text-center p-2">Gambar Pos Keluar</p>
                        <img
                            src="/images/car-with-person.jpg"
                            alt="car-out"
                            className="w-full aspect-[2] object-cover"
                        />
                    </div>
                </div>
                <div className="h-full flex-1 grid grid-cols-2 gap-16 items-center">
                    <div className="h-[calc(100vh-330px)] flex flex-col gap-5">
                        <div className="flex flex-col h-full">
                            <div className="bg-black rounded-tr-2xl rounded-tl-2xl">
                                {" "}
                                <p className="text-white text-center p-2 text-2xl">
                                    Detail Parkir
                                </p>
                            </div>
                            <div className="bg-white px-10 pt-5 pb-5 flex flex-col gap-10 min-w-[400px] h-full rounded-br-2xl rounded-bl-2xl">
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
                                <div className="flex flex-col font-bold items-end gap-2.5 mt-auto">
                                    <label className="text-xl">
                                        TOTAL TARIF:
                                    </label>
                                    <p className="text-[40px]">RP 16.000</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="h-[calc(100vh-330px)] flex flex-col gap-5 items-center">
                        <div className="flex flex-col h-full">
                            <div className="bg-black rounded-tr-2xl rounded-tl-2xl">
                                {" "}
                                <p className="text-white text-center p-2 text-2xl">
                                    Pembayaran <span className="font-bold">QRIS</span>
                                </p>
                            </div>
                            <div className="bg-white px-10 pb-10 flex flex-col justify-center items-center gap-[36px] min-w-[400px] h-full rounded-br-2xl rounded-bl-2xl">
                                <div className="flex flex-col gap-5 my-auto">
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
                                <div className="flex flex-col gap-2.5 mt-auto">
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
            </div>
        </div>
    );
}
