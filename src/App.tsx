import { useEffect, useRef, useState } from "react";
import {
    writeTextFile,
    BaseDirectory,
    readTextFile,
    mkdir,
} from "@tauri-apps/plugin-fs";
import Welcome from "./Welcome";
import ExitWelcome from "./ExitWelcome";
import VehicleInside from "./VehicleInside";
import EntryGranted from "./EntryGranted";
import Checkout from "./Checkout";
import PaymentFailed from "./PaymentFailed";
import ThankYou from "./ThankYou";
import Header from "./components/Header";
import Footer from "./components/Footer";
import DatabaseSetup from "./DatabaseSetup";
import "./App.css";
import useAutoTheme from "./hooks/useAutoTheme";
import Idle from "./Idle";
import PaymentFailedLowBalance from "./PaymentFailedLowBalance";

type UIState =
    | "welcome"
    | "exit-welcome"
    | "vehicle-inside"
    | "entry-granted"
    | "checkout"
    | "idle"
    | "payment-failed"
    | "payment-failed-low-balance"
    | "thank-you";

// type DatabaseSetupData = {
//     username: string;
//     password: string;
//     database_name: string;
// };

type ConfigData = {
    name: string;
    pos_name: string;
};

type SavedConfig = {
    locationName: string;
    posName: string;
};

type VehicleData = {
    image: string;
    big_plate: string;
    receipt_id: string;
    entry_at: string;
};

type EntryGrantedData = {
    image1: string;
    image2: string;
    big_plate: string;
    balance: string;
    warning: string;
};

type CheckoutData = {
    image1: string;
    image2: string;
    post: string;
    plate: string;
    entry_at: string;
    exit_at: string;
    duration: string;
    tariff: string;
    payment_qris: string;
};

type IdleData = {
    video: string[];
};

export default function App() {
    const [ui, setUi] = useState<UIState | null>(null);
    const [configData, setConfigData] = useState<ConfigData | null>(null);
    const [vehicleData, setVehicleData] = useState<VehicleData | null>(null);
    const [checkoutData, setCheckoutData] = useState<CheckoutData | null>(null);
    const [entryGrantedData, setEntryGrantedData] =
        useState<EntryGrantedData | null>(null);
    const [idleData, setidleData] = useState<IdleData | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    const wsRef = useRef<WebSocket | null>(null);

    const isDarkMode = useAutoTheme();

    const saveConfigToFile = async (config: SavedConfig) => {
        try {
            await mkdir("", {
                baseDir: BaseDirectory.AppConfig,
                recursive: true,
            }).catch(() => {});
            const configText = `location_name=${config.locationName}\npos_name=${config.posName}\n`;
            await writeTextFile("config.txt", configText, {
                baseDir: BaseDirectory.AppConfig,
            });
            return { success: true };
        } catch (error) {
            console.error("Error saving config:", error);
            return { success: false, message: "Failed to save configuration" };
        }
    };

    const loadConfigFromFile = async (): Promise<SavedConfig | null> => {
        try {
            const configText = await readTextFile("config.txt", {
                baseDir: BaseDirectory.AppConfig,
            });
            const lines = configText.split(/\r?\n/);
            const values = lines.reduce<Record<string, string>>((acc, line) => {
                const [rawKey, ...rawValue] = line.split("=");
                if (rawKey) {
                    acc[rawKey.trim()] = rawValue.join("=").trim();
                }
                return acc;
            }, {});
            if (!values.location_name || !values.pos_name) {
                return null;
            }
            return {
                locationName: values.location_name,
                posName: values.pos_name,
            };
        } catch (error) {
            console.log("No saved config found or error reading config:", error);
            return null;
        }
    };

    useEffect(() => {
        const initializeApp = async () => {
            setIsLoading(true);
            const savedConfig = await loadConfigFromFile();

            if (savedConfig) {
                setConfigData({
                    name: savedConfig.locationName,
                    pos_name: savedConfig.posName,
                });
                initializeWebSocket();
                setUi("welcome");
                setIsLoading(false);
            } else {
                setIsLoading(false);
            }
        };

        initializeApp();
    }, []);

    const handleDatabaseSetupWrapper = async (
        locationName: string,
        posName: string,
    ) => {
        const result = await saveConfigToFile({ locationName, posName });
        if (result.success) {
            setConfigData({ name: locationName, pos_name: posName });
            initializeWebSocket();
            setUi("welcome");
        }
        return result;
    };

    const initializeWebSocket = () => {
        const ws = new WebSocket("ws://127.0.0.1:14221/ws");
        wsRef.current = ws;

        ws.onopen = () => console.log("WebSocket connected");

        ws.onmessage = (ev) => {
            try {
                const data = JSON.parse(ev.data);
                if (data && data.ui) {
                    if (data.ui === "config" && data.data) {
                        // Update config data if it comes from backend
                        // but don't override if already set from selection
                        if (
                            !configData &&
                            data.data.name &&
                            data.data.pos_name
                        ) {
                            setConfigData({
                                name: String(data.data.name),
                                pos_name: String(data.data.pos_name),
                            });
                        }
                        return;
                    }

                    setUi(data.ui as UIState);
                    setVehicleData(null);
                    setidleData(null);
                    setEntryGrantedData(null);
                    setCheckoutData(null);

                    if (data.ui === "idle" && data.data) {
                        setidleData({
                            video: data.data.video || [],
                        });
                    }

                    if (data.ui === "vehicle-inside" && data.data) {
                        setVehicleData({
                            image: String(data.data.image ?? ""),
                            big_plate: String(data.data.big_plate ?? ""),
                            receipt_id: String(data.data.receipt_id ?? ""),
                            entry_at: String(data.data.entry_at ?? ""),
                        });
                    }

                    if (data.ui === "entry-granted" && data.data) {
                        setEntryGrantedData({
                            image1: String(data.data.image1 ?? ""),
                            image2: String(data.data.image2 ?? ""),
                            big_plate: String(data.data.big_plate ?? ""),
                            balance: String(data.data.balance ?? ""),
                            warning: String(data.data.warning ?? ""),
                        });
                    }
                    if (data.ui === "checkout" && data.data) {
                        setCheckoutData({
                            image1: String(data.data.image1 ?? ""),
                            image2: String(data.data.image2 ?? ""),
                            post: String(data.data.post ?? ""),
                            plate: String(data.data.plate ?? ""),
                            entry_at: String(data.data.entry_at ?? ""),
                            exit_at: String(data.data.exit_at ?? ""),
                            duration: String(data.data.duration ?? ""),
                            tariff: String(data.data.tariff ?? ""),
                            payment_qris: String(data.data.payment_qris),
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
    };

    useEffect(() => {
        return () => {
            if (wsRef.current) {
                wsRef.current.close();
            }
        };
    }, []);

    if (isLoading) {
        return (
            <section className="flex w-screen h-screen items-center justify-center bg-gray-900">
                <div className="text-white text-xl">Loading...</div>
            </section>
        );
    }
    return (
        <section
            className={`flex w-screen h-screen items-center justify-center`}
        >
            {configData ? (
                <>
                    <Header data={configData} />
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
                    <div
                        className={`absolute top-0 left-0 w-full h-full ${
                            isDarkMode && "bg-black/80"
                        } pointer-events-none`}
                    />
                    {ui === "idle" && <Idle data={idleData} />}
                    {ui === "welcome" && <Welcome />}
                    {ui === "exit-welcome" && <ExitWelcome />}
                    {ui === "vehicle-inside" && (
                        <VehicleInside data={vehicleData} />
                    )}
                    {ui === "entry-granted" && (
                        <EntryGranted data={entryGrantedData} />
                    )}
                    {ui === "checkout" && <Checkout data={checkoutData} />}
                    {ui === "payment-failed" && <PaymentFailed />}
                    {ui === "payment-failed-low-balance" && (
                        <PaymentFailedLowBalance />
                    )}
                    {ui === "thank-you" && <ThankYou />}
                    {ui === null && <Welcome />}
                    <Footer data={configData} />
                </>
            ) : (
                <DatabaseSetup onSetup={handleDatabaseSetupWrapper} />
            )}
        </section>
    );
}
