
export default function VehicleInside() {
    return (
        <div className="absolute left-[60px] right-[60px] top-[180px] bottom-36 mx-auto flex">
            <div className="flex w-full my-auto gap-16">
                <div className="flex flex-col gap-5 items-center">
                    <p className="font-bold text-[40px] text-[#2E2E2E] text-center">
                        MAAF, KENDARAAN<br/>ANDA MASIH DI DALAM
                    </p>
                    <div className="flex flex-col bg-black rounded-2xl">
                        <p className="text-white text-center p-2">
                            Gambar Pos Masuk
                        </p>
                        <div>
                            <img
                                src="/images/car-example.jpg"
                                alt="car-in"
                                className="object-cover aspect-[2] rounded-br-2xl rounded-bl-2xl"
                            />
                        </div>
                    </div>
                </div>
                <div className="flex-1 flex flex-col gap-10">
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
                                25-07-25 09:44
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
