import { CheckCircle, XCircle, X } from "lucide-react";
import { useEffect } from "react";

interface ToastProps {
    message: string;
    type: "success" | "error";
    onClose: () => void;
    duration?: number;
}

export function Toast({ message, type, onClose, duration = 3000 }: ToastProps) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [duration, onClose]);

    return (
        <div className="fixed top-20 right-6 z-[60] animate-slide-in">
            <div className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg ${
                type === "success" 
                    ? "bg-green-50 border border-green-200" 
                    : "bg-red-50 border border-red-200"
            }`}>
                <div className={type === "success" ? "text-green-600" : "text-red-600"}>
                    {type === "success" ? <CheckCircle size={20} /> : <XCircle size={20} />}
                </div>
                <p className={`text-sm font-medium ${
                    type === "success" ? "text-green-800" : "text-red-800"
                }`}>
                    {message}
                </p>
                <button
                    onClick={onClose}
                    className={`ml-2 hover:opacity-70 transition-opacity ${
                        type === "success" ? "text-green-600" : "text-red-600"
                    }`}
                >
                    <X size={16} />
                </button>
            </div>
        </div>
    );
}
