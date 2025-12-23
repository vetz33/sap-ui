export default function Idle() {
    return (
        <div className="w-full max-w-[1920px] m-auto relative">
            <div className="min-h-screen flex flex-col justify-center items-center gap-10">
                <video
                    className="absolute top-0 left-0 w-full h-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                >
                    <source src="/videos/background.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            </div>
        </div>
    );
}
