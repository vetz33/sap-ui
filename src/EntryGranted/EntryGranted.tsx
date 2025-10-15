export default function EntryGranted() {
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
                <div className="flex flex-1 h-full justify-center items-center gap-16">
                    <div className="flex flex-col gap-10 items-center">
                        <p className="text-[#2E2E2E] text-6xl leading-20 text-center font-bold">
                            SILAKAN MASUK
                        </p>
                        <div className="w-full flex flex-col gap-10">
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
                        <p className="text-3xl font-bold text-[#E51E1E]">
                            Mohon maaf, saldo anda sudah rendah. Jangan lupa
                            untuk top up kartu anda.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
