import { useEffect, useRef, useState } from "react";
import {
    writeTextFile,
    BaseDirectory,
    remove,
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
import ConfigSelection from "./ConfigSelection";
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
    serverIp?: string;
    username: string;
    password: string;
    database: string;
    configName: string;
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

const getEncryptionKey = async (): Promise<CryptoKey> => {
    const keyMaterial = "parking-system-encryption-key-v1";
    const enc = new TextEncoder();
    const keyData = enc.encode(keyMaterial);

    const baseKey = await crypto.subtle.importKey(
        "raw",
        keyData,
        { name: "PBKDF2" },
        false,
        ["deriveBits", "deriveKey"],
    );

    return crypto.subtle.deriveKey(
        {
            name: "PBKDF2",
            salt: enc.encode("parking-salt"),
            iterations: 100000,
            hash: "SHA-256",
        },
        baseKey,
        { name: "AES-GCM", length: 256 },
        false,
        ["encrypt", "decrypt"],
    );
};

const encryptData = async (data: string): Promise<string> => {
    const key = await getEncryptionKey();
    const enc = new TextEncoder();
    const encodedData = enc.encode(data);

    const iv = crypto.getRandomValues(new Uint8Array(12));

    const encryptedData = await crypto.subtle.encrypt(
        {
            name: "AES-GCM",
            iv: iv,
        },
        key,
        encodedData,
    );

    const combined = new Uint8Array(iv.length + encryptedData.byteLength);
    combined.set(iv, 0);
    combined.set(new Uint8Array(encryptedData), iv.length);

    return btoa(String.fromCharCode(...combined));
};

const decryptData = async (encryptedBase64: string): Promise<string> => {
    const key = await getEncryptionKey();

    const combined = Uint8Array.from(atob(encryptedBase64), (c) =>
        c.charCodeAt(0),
    );

    const iv = combined.slice(0, 12);
    const encryptedData = combined.slice(12);

    const decryptedData = await crypto.subtle.decrypt(
        {
            name: "AES-GCM",
            iv: iv,
        },
        key,
        encryptedData,
    );

    const dec = new TextDecoder();
    return dec.decode(decryptedData);
};

export default function App() {
    const [ui, setUi] = useState<UIState | null>(null);
    const [configData, setConfigData] = useState<ConfigData | null>(null);
    const [vehicleData, setVehicleData] = useState<VehicleData | null>(null);
    const [checkoutData, setCheckoutData] = useState<CheckoutData | null>(null);
    const [entryGrantedData, setEntryGrantedData] =
        useState<EntryGrantedData | null>(null);
    const [idleData, setidleData] = useState<IdleData | null>(null);
    const [configNames, setConfigNames] = useState<string[]>([]);
    const [posNames, setPosNames] = useState<string[]>([]);
    const [showConfigSelection, setShowConfigSelection] = useState(false);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    const wsRef = useRef<WebSocket | null>(null);

    const isDarkMode = useAutoTheme();

    const saveConfigToFile = async (config: SavedConfig) => {
        try {
            await mkdir("", {
                baseDir: BaseDirectory.AppConfig,
                recursive: true,
            }).catch(() => {});
            const encryptedConfig = await encryptData(JSON.stringify(config));

            await writeTextFile("config.enc", encryptedConfig, {
                baseDir: BaseDirectory.AppConfig,
            });
        } catch (error) {
            console.error("Error saving config:", error);
        }
    };

    const loadConfigFromFile = async (): Promise<SavedConfig | null> => {
        try {
            const encryptedConfig = await readTextFile("config.enc", {
                baseDir: BaseDirectory.AppConfig,
            });

            const decryptedConfig = await decryptData(encryptedConfig);
            return JSON.parse(decryptedConfig) as SavedConfig;
        } catch (error) {
            console.log(
                "No saved config found or error reading config:",
                error,
            );
            return null;
        }
    };

    const deleteConfigFile = async () => {
        try {
            await remove("config.enc", {
                baseDir: BaseDirectory.AppConfig,
            });
        } catch (error) {
            console.log("Error deleting config file:", error);
        }
    };

    useEffect(() => {
        const initializeApp = async () => {
            setIsLoading(true);
            const savedConfig = await loadConfigFromFile();

            if (savedConfig) {
                const setupResult = await handleDatabaseSetup(
                    savedConfig.username,
                    savedConfig.password,
                    savedConfig.database,
                    savedConfig.serverIp || "127.0.0.1",
                    true,
                );

                if (setupResult.success) {
                    const selectResult = await handleConfigSelection(
                        savedConfig.configName,
                        savedConfig.posName,
                    );

                    if (!selectResult.success) {
                        console.error(
                            "Auto-config selection failed, clearing saved config",
                        );
                        await deleteConfigFile();
                        setIsLoading(false);
                    }
                } else {
                    console.error("Auto-setup failed, clearing saved config");
                    await deleteConfigFile();
                    setIsLoading(false);
                }
            } else {
                setIsLoading(false);
            }
        };

        initializeApp();
    }, []);

    const handleDatabaseSetup = async (
        username: string,
        password: string,
        database: string,
        serverIp: string,
        skipSelection = false,
    ) => {
        try {
            const response = await fetch("http://127.0.0.1:14221/setup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ username, password, database, server_ip: serverIp }),
            });

            const result = await response.json();

            if (result.success) {
                // Store the config and pos names for selection
                setConfigNames(result.config_names || []);
                setPosNames(result.pos_names || []);
                if (!skipSelection) {
                    setShowConfigSelection(true);
                }
                return { success: true };
            } else {
                return { success: false, message: result.message };
            }
        } catch (error) {
            return {
                success: false,
                message:
                    error instanceof Error
                        ? error.message
                        : "Connection failed",
            };
        }
    };

    const handleConfigSelection = async (
        configName: string,
        posName: string,
    ) => {
        try {
            const response = await fetch(
                "http://127.0.0.1:14221/select-config",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        config_name: configName,
                        pos_name: posName,
                    }),
                },
            );

            const result = await response.json();

            if (result.success) {
                // Set config data immediately
                setConfigData({
                    name: configName,
                    pos_name: posName,
                });
                setShowConfigSelection(false);
                setIsLoading(false);

                // Initialize WebSocket after config selection
                initializeWebSocket();
                // Navigate to welcome screen
                setUi("welcome");
                return { success: true };
            } else {
                return { success: false, message: result.message };
            }
        } catch (error) {
            return {
                success: false,
                message:
                    error instanceof Error ? error.message : "Selection failed",
            };
        }
    };

    const handleDatabaseSetupWrapper = async (
        username: string,
        password: string,
        database: string,
        serverIp: string,
    ) => {
        const result = await handleDatabaseSetup(
            username,
            password,
            database,
            serverIp,
        );

        if (result.success) {
            (window as any).__tempCredentials = {
                username,
                password,
                database,
                serverIp,
            };
        }

        return result;
    };

    const handleConfigSelectionWrapper = async (
        configName: string,
        posName: string,
    ) => {
        const result = await handleConfigSelection(configName, posName);

        if (result.success) {
            const tempCreds = (window as any).__tempCredentials;
            if (tempCreds) {
                await saveConfigToFile({
                    username: tempCreds.username,
                    password: tempCreds.password,
                    database: tempCreds.database,
                    serverIp: tempCreds.serverIp,
                    configName,
                    posName,
                });
                delete (window as any).__tempCredentials;
            }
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
            ) : showConfigSelection ? (
                <ConfigSelection
                    configNames={configNames}
                    posNames={posNames}
                    onSelect={handleConfigSelectionWrapper}
                />
            ) : (
                <DatabaseSetup onSetup={handleDatabaseSetupWrapper} />
            )}
        </section>
    );
}
