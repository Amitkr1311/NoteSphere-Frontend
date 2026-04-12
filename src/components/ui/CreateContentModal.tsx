import { useRef, useState } from "react";
import { Button } from "./Button";
import { CrossIcon } from "./CrossIcon";
import { InputBox } from "./InputBox";
import { Toast } from "./Toast";
import { BACKEND_URL } from "../../config";
import axios from "axios"
import { AppDispatch } from "./store";
import { useDispatch } from "react-redux";
import { fetchContents } from "./contentSlice";

enum contentType {
    Youtube = "youtube",
    Twitter = "twitter",
    Instagram = "instagram",
    Medium = "medium",
    LinkedIn = "linkedin",
    Github = "github",
    Reddit = "reddit"
}

export function CreateContentModal({open, onClose}: any) {

    const titleref = useRef<HTMLInputElement>(null);
    const linkref = useRef<HTMLInputElement>(null);
    const [type, setType] = useState(contentType.Youtube);
    const [isLoading, setIsLoading] = useState(false);
    const [toast, setToast] = useState<{ show: boolean; message: string; type: "success" | "error" }>({ 
        show: false, 
        message: "", 
        type: "success" 
    });
    const dispatch = useDispatch<AppDispatch>();

    async function addContent() {
        const title = titleref.current?.value;
        const link = linkref.current?.value;

        if (!title || !link) {
            setToast({ show: true, message: "Please fill in all fields!", type: "error" });
            return;
        }

        setIsLoading(true);

        try {
            await axios.post(
                `${BACKEND_URL}/api/v1/content`,
                { title, type, link },
                {
                    headers: {
                        Authorization: localStorage.getItem("token"),
                    },
                }
            );

            // ✅ Show success toast
            setToast({ show: true, message: "Content added successfully! 🎉", type: "success" });

            // ✅ Clear form inputs
            if (titleref.current) titleref.current.value = "";
            if (linkref.current) linkref.current.value = "";

            // ✅ Reset type to default
            setType(contentType.Youtube);

            // ✅ Refresh the content list immediately after adding
            setTimeout(() => {
                dispatch(fetchContents());
                onClose();
            }, 1500);

        } catch (err) {
            console.error("Failed to add content:", err);
            setToast({ show: true, message: "Failed to add content. Please try again.", type: "error" });
        } finally {
            setIsLoading(false);
        }
    }

    const handleClose = () => {
        if (!isLoading) {
            onClose();
        }
    };

    return <div>
        {open && (
            <div className="w-screen h-screen bg-black fixed top-0 left-0 opacity-90 flex justify-center items-center z-50">
                <div className="bg-slate-600 opacity-100 p-6 rounded-lg min-w-96 z-50 relative shadow-2xl">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-white">Add New Content</h2>
                        <button 
                            onClick={handleClose} 
                            className={`cursor-pointer transition-opacity ${isLoading ? "opacity-50 cursor-not-allowed" : "hover:opacity-80"}`}
                            disabled={isLoading}
                        > 
                            <CrossIcon />
                        </button>
                    </div>

                    {/* Input Fields */}
                    <div className="space-y-4 mb-6 font-medium">
                        <InputBox 
                            ref={titleref} 
                            placeholder="Title" 
                            disabled={isLoading}
                        />
                        <InputBox 
                            ref={linkref} 
                            placeholder="Link URL" 
                            disabled={isLoading}
                        />
                    </div>

                    {/* Content Type Selection */}
                    <div className="mb-6">
                        <h3 className="text-sm font-semibold text-white mb-3">Content Type</h3>
                        <div className="flex flex-wrap gap-2 justify-start">
                            <Button 
                                size="sm" 
                                text="Youtube" 
                                variant={type===contentType.Youtube ? "primary" : "secondary"} 
                                onClick={() => setType(contentType.Youtube)}
                                disabled={isLoading}
                            />
                            <Button 
                                size="sm" 
                                text="Twitter" 
                                variant={type===contentType.Twitter ? "primary" : "secondary"} 
                                onClick={() => setType(contentType.Twitter)}
                                disabled={isLoading}
                            />
                            <Button 
                                size="sm" 
                                text="Instagram" 
                                variant={type===contentType.Instagram ? "primary" : "secondary"} 
                                onClick={() => setType(contentType.Instagram)}
                                disabled={isLoading}
                            />
                            <Button 
                                size="sm" 
                                text="Medium" 
                                variant={type===contentType.Medium ? "primary" : "secondary"} 
                                onClick={() => setType(contentType.Medium)}
                                disabled={isLoading}
                            />
                            <Button 
                                size="sm" 
                                text="LinkedIn" 
                                variant={type===contentType.LinkedIn ? "primary" : "secondary"} 
                                onClick={() => setType(contentType.LinkedIn)}
                                disabled={isLoading}
                            />
                            <Button 
                                size="sm" 
                                text="Github" 
                                variant={type===contentType.Github ? "primary" : "secondary"} 
                                onClick={() => setType(contentType.Github)}
                                disabled={isLoading}
                            />
                            <Button 
                                size="sm" 
                                text="Reddit" 
                                variant={type===contentType.Reddit ? "primary" : "secondary"} 
                                onClick={() => setType(contentType.Reddit)}
                                disabled={isLoading}
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-end gap-3">
                        <Button 
                            variant="secondary" 
                            size="md" 
                            text="Cancel" 
                            onClick={handleClose}
                            disabled={isLoading}
                        />
                        <button 
                            onClick={addContent}
                            disabled={isLoading}
                            className={`px-6 py-2 rounded-lg font-semibold transition-all flex items-center gap-2 ${
                                isLoading 
                                    ? "bg-gray-400 text-white cursor-not-allowed opacity-70" 
                                    : "bg-blue-600 text-white hover:bg-blue-700 active:scale-95"
                            }`}
                        >
                            {isLoading ? (
                                <>
                                    <span className="inline-block animate-spin">⏳</span>
                                    Adding...
                                </>
                            ) : (
                                "Submit"
                            )}
                        </button>
                    </div>

                    {/* Toast Notification */}
                    {toast.show && (
                        <Toast
                            message={toast.message}
                            type={toast.type}
                            onClose={() => setToast({ ...toast, show: false })}
                        />
                    )}
                </div>
            </div>
        )}
    </div>
}
