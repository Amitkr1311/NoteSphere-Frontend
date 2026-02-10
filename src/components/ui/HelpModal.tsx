import { X, Plus, Search, Share2, SidebarClose, ArrowDownUp } from "lucide-react";

interface HelpModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function HelpModal({ isOpen, onClose }: HelpModalProps) {
    if (!isOpen) return null;

    const helpItems = [
        {
            icon: <Plus size={20} />,
            title: "Add Content",
            description: "Click the 'Add' button to save articles, links, notes, and more to your Second Brain"
        },
        {
            icon: <Search size={20} />,
            title: "Search",
            description: "Use the search bar to quickly find any content you've saved"
        },
        {
            icon: <ArrowDownUp size={20} />,
            title: "Sort",
            description: "Organize your content by date, name, or type using the sort dropdown"
        },
        {
            icon: <Share2 size={20} />,
            title: "Share",
            description: "Share your entire brain with others using a secure link"
        },
        {
            icon: <SidebarClose size={20} />,
            title: "Sidebar",
            description: "Toggle the sidebar to view and filter content by platform"
        }
    ];

    return (
        <>
            {/* Backdrop */}
            <div 
                className="fixed inset-0 bg-black bg-opacity-50 z-[55] animate-fade-in"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-white rounded-xl shadow-2xl z-[60] animate-scale-in">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-900">Help & Documentation</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-gray-100"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 max-h-[70vh] overflow-y-auto">
                    <p className="text-gray-600 mb-6">
                        Welcome to Second Brain! Here's a quick guide to help you get started:
                    </p>

                    <div className="space-y-4">
                        {helpItems.map((item, index) => (
                            <div 
                                key={index}
                                className="flex gap-4 p-4 rounded-lg bg-purple-50 border border-purple-100 hover:bg-purple-100 transition-colors"
                            >
                                <div className="flex-shrink-0 w-10 h-10 bg-purple-600 text-white rounded-lg flex items-center justify-center">
                                    {item.icon}
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                                    <p className="text-sm text-gray-600">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-gray-200 bg-gray-50 rounded-b-xl">
                    <p className="text-sm text-gray-600 text-center">
                        Need more help? Contact us at <span className="text-purple-600 font-medium">support@secondbrain.com</span>
                    </p>
                </div>
            </div>
        </>
    );
}
