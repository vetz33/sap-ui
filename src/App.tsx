import { useEffect, useRef, useState } from "react";
import Welcome from "./Welcome";
import VehicleInside from "./VehicleInside";
import EntryGranted from "./EntryGranted";
import Checkout from "./Checkout";
import PaymentFailed from "./PaymentFailed";
import ThankYou from "./ThankYou";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "./App.css";

type UIState = "welcome" | "vehicle-inside" | "entry-granted" | "checkout" | "payment-failed" | "thank-you";

type VehicleData = {
    image: string;
    small_plate: string;
    big_plate: string;
    receipt_id: string;
    entry_at: string;
};

type EntryGrantedData = {
    image1: string,
    image2: string,
    big_plate: string,
    small_plate: string,
    balance: string,
    warning: string,
};

export default function App() {
    const [ui, setUi] = useState<UIState | null>(null);
    const [vehicleData, setVehicleData] = useState<VehicleData | null>(null);
    const [entryGrantedData, setEntryGrantedData] = useState<EntryGrantedData | null>(null);
    const wsRef = useRef<WebSocket | null>(null);

    useEffect(() => {
        const ws = new WebSocket("ws://127.0.0.1:14221/ws");
        wsRef.current = ws;

        ws.onopen = () => console.log("WebSocket connected");

        ws.onmessage = (ev) => {
            try {
                const data = JSON.parse(ev.data);
                if (data && data.ui) {
                    setUi(data.ui as UIState);
                    setVehicleData(null);
                    setEntryGrantedData(null);

                    if (data.ui === "vehicle-inside" && data.data) {
                        setVehicleData({
                            image: String(data.data.image ?? ""),
                            big_plate: String(data.data.big_plate ?? ""),
                            small_plate: String(data.data.small_plate ?? ""),
                            receipt_id: String(data.data.receipt_id ?? ""),
                            entry_at: String(data.data.entry_at ?? ""),
                        });
                    }

                    if (data.ui === "entry-granted" && data.data) {
                        setEntryGrantedData({
                            image1: String(data.data.image1 ?? ""),
                            image2: String(data.data.image2 ?? ""),
                            big_plate: String(data.data.big_plate ?? ""),
                            small_plate: String(data.data.small_plate ?? ""),
                            balance: String(data.data.balance ?? ""),
                            warning: String(data.data.warning ?? ""),
                        });
                    }
                }
            } catch (e) {
                console.warn("Invalid message", e);
            }
        };

        ws.onclose = () => {
            console.log("WebSocket closed");
            wsRef.current = null;
        };

        ws.onerror = (err) => console.error("WS error", err);

        return () => ws.close();
    }, []);

    return (
        <section className="flex w-screen h-screen items-center justify-center">
            <Header />
            <video
                className="absolute top-0 left-0 w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
            >
                <source src="/videos/background.mp4" type="video/mp4" />
                {/* Fallback text for unsupported browsers */}
                Your browser does not support the video tag.
            </video>
            {ui === "welcome" && <Welcome />}
            {ui === "vehicle-inside" && <VehicleInside data={vehicleData} />}
            {ui === "entry-granted" && <EntryGranted data={entryGrantedData}/>}
            {ui === "checkout" && <Checkout />}
            {ui === "payment-failed" && <PaymentFailed />}
            {ui === "thank-you" && <ThankYou />}
            {ui === null && <Welcome />}
            <Footer />
        </section>
    );
}
