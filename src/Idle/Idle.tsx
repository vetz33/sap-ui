import { useEffect, useRef, useState } from "react";

type IdleData = {
    video: string[];
};
export default function Idle({ data }: { data: IdleData | null }) {
    const [currentVideoIndex, setCurrentVideoIndex] = useState<number>(0);
    const videoRef = useRef<HTMLVideoElement>(null);

    const videos =
        data?.video && data.video.length > 0
            ? data.video
            : ["/videos/background.mp4"];

    useEffect(() => {
        const videoElement = videoRef.current;
        if (!videoElement) return;
        const handleVideoEnd = () => {
            setCurrentVideoIndex(
                (prevIndex) => (prevIndex + 1) % videos.length
            );
        };

        videoElement.addEventListener("ended", handleVideoEnd);
        return () => {
            videoElement.removeEventListener("ended", handleVideoEnd);
        };
    }, [videos.length]);

    useEffect(() => {
        const videoElement = videoRef.current;
        if (!videoElement) return;

        videoElement.load();
        videoElement.play().catch((error) => {
            console.error("Error playing video:", error);
        });
    }, [currentVideoIndex]);
    return (
        <div className="fixed inset-0 w-full h-full z-50">
            <video
                ref={videoRef}
                className="absolute top-0 left-0 w-full h-full object-cover"
                autoPlay
                muted
                playsInline
                key={currentVideoIndex}
            >
                <source src={videos[currentVideoIndex]} type="video/mp4" />
                Your browser does not support the video tag.
            </video>
        </div>
    );
}
