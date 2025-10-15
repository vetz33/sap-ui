export default function PaymentFailed() {
    return (
        <div className="w-full max-w-[1920px] m-auto relative">
            <div className="flex flex-col justify-center items-center gap-10">
                <img
                    src="/images/cross.png"
                    alt="car"
                    className="w-[250px] h-[250px]"
                />
                <div className="max-w-[1374px]">
                    <p className="text-6xl leading-20 text-center">
                        <span className="font-bold">MAAF,</span> Pembayaran
                        anda gagal. Mohon untuk coba lagi.
                    </p>
                </div>
            </div>
        </div>
    );
}
