import React, { useState } from "react";

interface AccessGateProps {
    onAccessGranted: () => void;
}

export default function AccessGate({ onAccessGranted }: AccessGateProps) {
    const [code, setCode] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (code === "1234") { // Dummy code
            onAccessGranted();
        } else {
            alert("Invalid code");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded shadow-md w-96">
                <h1 className="text-2xl font-bold mb-4">Access Gate</h1>
                <form onSubmit={handleSubmit}>
                    <input
                        type="password"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        className="w-full border p-2 mb-4 rounded"
                        placeholder="Enter access code"
                    />
                    <button
                        type="submit"
                        className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
                    >
                        Enter
                    </button>
                </form>
            </div>
        </div>
    );
}
