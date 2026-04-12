import { MenuIcon } from "../../Icon/menuIcon";
import { CloseIcon } from "../../Icon/closeIcon";
import { PlusIcon } from "../../Icon/PlusIcon";
import { ShareIcon } from "../../Icon/ShareIcon";
import { useState } from "react";
import { Brain, ChevronDown, HelpCircle, MessageCircle } from "lucide-react";
import axios from "axios";
import { BACKEND_URL } from "../../config";
import { Toast } from "./Toast";
import { HelpModal } from "./HelpModal";

interface NavbarProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    onAddContent?: () => void;
    onOpenChat?: () => void;
    onShare?: () => void;
    sortBy: string;
    onSortChange: (sortBy: string) => void;
    searchQuery?: string;
    onSearchChange?: (query: string) => void;
}

interface ToastState {
    show: boolean;
    message: string;
    type: "success" | "error";
}

export function Navbar({ isOpen, setIsOpen, onAddContent, onOpenChat, onShare, sortBy, onSortChange, searchQuery = "", onSearchChange }: NavbarProps) {
    const [sortOpen, setSortOpen] = useState(false);
    const [shareLoading, setShareLoading] = useState(false);
    const [toast, setToast] = useState<ToastState>({ show: false, message: "", type: "success" });
    const [helpModalOpen, setHelpModalOpen] = useState(false);

    const sortOptions = [
        { value: "recent", label: "Most Recent" },
        { value: "oldest", label: "Oldest First" },
        { value: "name", label: "Name (A-Z)" },
        { value: "type", label: "By Type" }
    ];

    const showToast = (message: string, type: "success" | "error") => {
        setToast({ show: true, message, type });
    };

    const handleShare = async () => {
        try {
            setShareLoading(true);
            const token = localStorage.getItem("token") || "";
            const response = await axios.post(
                `${BACKEND_URL}/api/v1/brain/share`,
                { share: true },
                { headers: { Authorization: token } }
            );

            const hash = response.data.hash;
            const fullLink = `${window.location.origin}/brain/${hash}`;
            
            await navigator.clipboard.writeText(fullLink);
            showToast("Share link copied to clipboard!", "success");
            
            if (onShare) onShare();
        } catch (error) {
            console.error("Error sharing brain:", error);
            showToast("Failed to share brain", "error");
        } finally {
            setShareLoading(false);
        }
    };

    const handleHelp = () => {
        setHelpModalOpen(true);
    };

    return (
        <>
            {/* Toast Notification */}
            {toast.show && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast({ ...toast, show: false })}
                />
            )}

            {/* Help Modal */}
            <HelpModal isOpen={helpModalOpen} onClose={() => setHelpModalOpen(false)} />
        <nav className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 shadow-md z-50 flex items-center px-6 gap-4">
            {/* Toggle Button */}
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    setIsOpen(!isOpen);
                }}
                className="flex items-center justify-center w-10 h-10 rounded-lg hover:bg-gray-100 transition-colors active:scale-95 flex-shrink-0"
                title={isOpen ? "Close sidebar" : "Open sidebar"}
            >
                {isOpen ? <CloseIcon /> : <MenuIcon />}
            </button>

            {/* Project Logo and Name */}
            <div className="flex items-center gap-2 flex-shrink-0">
                <div className="text-2xl text-purple-900">
                    <Brain className="w-8 h-8 text-purple-800" />
                </div>
                <div className="text-lg font-bold text-purple-900 whitespace-nowrap">
                    Second Brain
                </div>
            </div>

            {/* Search Bar */}
            <div className="flex-1 min-w-0">
                <input
                    type="text"
                    placeholder="Search content..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange?.(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all bg-gray-50 text-sm"
                />
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-2 flex-shrink-0">
                {/* Sort Dropdown */}
                <div className="relative">
                    <button
                        onClick={() => setSortOpen(!sortOpen)}
                        className="flex items-center gap-2 px-3 py-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors text-sm font-medium border border-gray-300"
                        title="Sort options"
                    >
                        {sortOptions.find(opt => opt.value === sortBy)?.label || "Sort by"}
                        <ChevronDown size={16} className={`transition-transform ${sortOpen ? "rotate-180" : ""}`} />
                    </button>
                    
                    {/* Sort Dropdown Menu */}
                    {sortOpen && (
                        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                            {sortOptions.map((option) => (
                                <button
                                    key={option.value}
                                    onClick={() => {
                                        onSortChange(option.value);
                                        setSortOpen(false);
                                    }}
                                    className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                                        sortBy === option.value
                                            ? "bg-purple-100 text-purple-900 font-medium"
                                            : "text-gray-700 hover:bg-gray-100"
                                    }`}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Help Button */}
                <button
                    onClick={handleHelp}
                    className="flex items-center justify-center w-10 h-10 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors active:scale-95"
                    title="Help & Documentation"
                >
                    <HelpCircle size={20} />
                </button>

                {/* Chat Button */}
                <button
                    onClick={onOpenChat}
                    className="flex items-center justify-center w-12 h-12 text-purple-600 rounded-lg hover:bg-purple-100 transition-colors active:scale-95"
                    title="Chat with your content"
                >
                    <MessageCircle size={22} />
                </button>

                {/* Add Content Button */}
                <button
                    onClick={onAddContent}
                    className="flex items-center justify-center gap-2 px-6 py-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors active:scale-95 font-medium text-sm min-w-fit"
                    title="Add new content"
                >
                    <PlusIcon size="md" />
                    Add
                </button>

                {/* Share Button */}
                <button
                    onClick={handleShare}
                    disabled={shareLoading}
                    className="flex items-center justify-center gap-2 px-6 py-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors active:scale-95 font-medium text-sm disabled:opacity-50 min-w-fit"
                    title="Share your brain"
                >
                    <ShareIcon
                        size="md"
                    />
                    {shareLoading ? "Sharing..." : "Share"}
                </button>
            </div>
        </nav>
    </>
    );
}
