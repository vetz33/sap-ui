import { useState } from "react";

interface ConfigSelectionProps {
    configNames: string[];
    posNames: string[];
    onSelect: (configName: string, posName: string) => Promise<{ success: boolean; message?: string }>;
}

export default function ConfigSelection({ configNames, posNames, onSelect }: ConfigSelectionProps) {
    const [selectedConfig, setSelectedConfig] = useState("");
    const [selectedPos, setSelectedPos] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!selectedConfig || !selectedPos) {
            setError("Please select both configuration and POS");
            return;
        }

        setError("");
        setLoading(true);

        const result = await onSelect(selectedConfig, selectedPos);

        if (!result.success) {
            setError(result.message || "Failed to apply configuration");
            setLoading(false);
        }
    };

    return (
        <div className="relative z-10 bg-white/90 backdrop-blur-sm rounded-lg shadow-xl p-8 max-w-md w-full mx-4">
            <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">
                Select Configuration
            </h1>
            <p className="text-gray-600 mb-6 text-center text-sm">
                Choose your configuration and POS settings
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="config" className="block text-sm font-medium text-gray-700 mb-1">
                        Configuration Name
                    </label>
                    <select
                        id="config"
                        value={selectedConfig}
                        onChange={(e) => setSelectedConfig(e.target.value)}
                        required
                        disabled={loading}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                    >
                        <option value="">Select a configuration</option>
                        {configNames.map((name) => (
                            <option key={name} value={name}>
                                {name}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="pos" className="block text-sm font-medium text-gray-700 mb-1">
                        POS Name
                    </label>
                    <select
                        id="pos"
                        value={selectedPos}
                        onChange={(e) => setSelectedPos(e.target.value)}
                        required
                        disabled={loading}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                    >
                        <option value="">Select a POS</option>
                        {posNames.map((name) => (
                            <option key={name} value={name}>
                                {name}
                            </option>
                        ))}
                    </select>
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
                            Applying...
                        </>
                    ) : (
                        "Continue"
                    )}
                </button>
            </form>
        </div>
    );
}
