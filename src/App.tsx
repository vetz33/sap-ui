import React, { useEffect, useRef, useState } from "react";
import Welcome from "./Welcome";
import VehicleInside from "./VehicleInside";
import EntryGranted from "./EntryGranted";
import Checkout from "./Checkout";
import PaymentFailed from "./PaymentFailed";
import ThankYou from "./ThankYou";
import "./App.css";

type UIState = "home" | "entrance" | "settings" | "profile";

export default function App() {
    const [ui, setUi] = useState<UIState | null>(null);
    const wsRef = useRef<WebSocket | null>(null);

    // Connect to WebSocket
    useEffect(() => {
        const ws = new WebSocket("ws://127.0.0.1:14221/ws");
        wsRef.current = ws;

        ws.onopen = () => console.log("WebSocket connected");

        ws.onmessage = (ev) => {
            try {
                const data = JSON.parse(ev.data);
                if (data && data.ui) {
                    setUi(data.ui as UIState);
                    console.log("Received broadcast:", data);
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

    // New: trigger a specific UI endpoint
    async function triggerUi(nextUi: UIState) {
        try {
            const res = await fetch(`http://127.0.0.1:14221/${nextUi}`, {
                method: "GET",
            });
            const data = await res.json();
            console.log("➡️ Triggered:", data);
            // UI will update via WebSocket broadcast anyway
            setUi(data.ui);
        } catch (e) {
            console.error("Failed to call endpoint", e);
        }
    }

    return (
        <div>
            {ui === "welcome" && <Welcome />}
            {ui === "vehicle-inside" && <VehicleInside />}
            {ui === "entry-granted" && <EntryGranted />}
            {ui === "checkout" && <Checkout />}
            {ui === "payment-failed" && <PaymentFailed />}
            {ui === "thank-you" && <ThankYou />}
            {ui === null && <Welcome />}
        </div>
    );
}
