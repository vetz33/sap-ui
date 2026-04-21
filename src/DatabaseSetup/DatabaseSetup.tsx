import { useState } from "react";

interface DatabaseSetupProps {
    onSetup: (username: string, password: string, database: string, serverIp: string) => Promise<{ success: boolean; message?: string }>;
}

export default function DatabaseSetup({ onSetup }: DatabaseSetupProps) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [database, setDatabase] = useState("");
    const [serverIp, setServerIp] = useState("127.0.0.1");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        const result = await onSetup(username, password, database, serverIp);

        if (!result.success) {
            setError(result.message || "Failed to connect to database");
            setLoading(false);
        }
    };

    return (
        <div className="relative z-10 bg-white/90 backdrop-blur-sm rounded-lg shadow-xl p-8 max-w-md w-full mx-4">
            <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">
                Database Setup
            </h1>
            <p className="text-gray-600 mb-6 text-center text-sm">
                Enter your MySQL database credentials to continue
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="serverIp" className="block text-sm font-medium text-gray-700 mb-1">
                        Server IP
                    </label>
                    <input
                        id="serverIp"
                        type="text"
                        value={serverIp}
                        onChange={(e) => setServerIp(e.target.value)}
                        required
                        disabled={loading}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                        placeholder="127.0.0.1"
                    />
                </div>

                <div>
                    <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                        Username
                    </label>
                    <input
                        id="username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        disabled={loading}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                        placeholder="Database Username"
                    />
                </div>

                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                        Password
                    </label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        disabled={loading}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                        placeholder="Database Password"
                    />
                </div>

                <div>
                    <label htmlFor="database" className="block text-sm font-medium text-gray-700 mb-1">
                        Database Name
                    </label>
                    <input
                        id="database"
                        type="text"
                        value={database}
                        onChange={(e) => setDatabase(e.target.value)}
                        required
                        disabled={loading}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                        placeholder="Database Name"
                    />
                </div>

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                        {error}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition disabled:bg-blue-400 disabled:cursor-not-allowed flex items-center justify-center"
                >
                    {loading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Connecting...
                        </>
                    ) : (
                        "Connect to Database"
                    )}
                </button>
            </form>

            <p className="mt-4 text-xs text-gray-500 text-center">
                Make sure your MySQL server is reachable from this machine
            </p>
        </div>
    );
}
