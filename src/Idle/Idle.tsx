import { convertFileSrc } from "@tauri-apps/api/core";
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

    const getVideoSrc = (path: string): string => {
        if (path.startsWith("http://") || path.startsWith("https://")) {
            return path;
        }
        if (path.startsWith("/")) {
            return path;
        }
        return convertFileSrc(path);
    };

    const getVideoType = (path: string): string => {
        const ext = path.split(".").pop()?.toLowerCase();
        const types: Record<string, string> = {
            mp4: "video/mp4",
            webm: "video/webm",
            ogg: "video/ogg",
            wmv: "video/x-ms-wmv",
        };
        return types[ext || ""] || "video/mp4";
    };

    useEffect(() => {
        const videoElement = videoRef.current;
        if (!videoElement) return;

        const handleVideoEnd = () => {
            const nextIndex = (currentVideoIndex + 1) % videos.length;

            setCurrentVideoIndex(nextIndex);
        };

        const handleCanPlay = () => {
            videoElement.play().catch((error) => {
                console.error("Error playing video:", error);
                const nextIndex = (currentVideoIndex + 1) % videos.length;
                if (nextIndex !== currentVideoIndex) {
                    setCurrentVideoIndex(nextIndex);
                }
            });
        };
        const handleError = (e: Event) => {
            console.error("Video error:", e);
            const nextIndex = (currentVideoIndex + 1) % videos.length;
            setCurrentVideoIndex(nextIndex);
        };

        videoElement.addEventListener("ended", handleVideoEnd);
        videoElement.addEventListener("canplay", handleCanPlay);
        videoElement.addEventListener("error", handleError);

        videoElement.load();

        return () => {
            videoElement.removeEventListener("ended", handleVideoEnd);
            videoElement.removeEventListener("canplay", handleCanPlay);
            videoElement.removeEventListener("error", handleError);
        };
    }, [currentVideoIndex, videos.length]);

    return (
        <div className="fixed inset-0 w-full h-full z-50">
            <video
                ref={videoRef}
                className="absolute top-0 left-0 w-full h-full object-cover"
                autoPlay
                muted={false}
                playsInline
                key={currentVideoIndex}
            >
                <source
                    src={getVideoSrc(videos[currentVideoIndex])}
                    type={getVideoType(videos[currentVideoIndex])}
                />
                Your browser does not support the video tag.
            </video>
        </div>
    );
}
