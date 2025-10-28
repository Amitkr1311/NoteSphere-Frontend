import { useState } from "react";
import { Button } from "./Button";
import { ShareIcon } from "../../Icon/ShareIcon";
import { CopyIcon } from "lucide-react"; // ✅ use lucide-react icons
import axios from "axios";
import { BACKEND_URL } from "../../config";

export function ShareBrainButton() {
  const [isSharing, setIsSharing] = useState(false);
  const [shareLink, setShareLink] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleShare() {
    try {
      setLoading(true);

      const token = localStorage.getItem("token") || "";
      const response = await axios.post(
        `${BACKEND_URL}/api/v1/brain/share`,
        { share: !isSharing },
        { headers: { Authorization: token } }
      );

      if (!isSharing) {
        const hash = response.data.hash;
        const fullLink = `${window.location.origin}/share/${hash}`;
        setShareLink(fullLink);
        setIsSharing(true);

        await navigator.clipboard.writeText(fullLink);
      } else {
        setShareLink(null);
        setIsSharing(false);
      }
    } catch (error) {
      console.error("Error sharing brain:", error);
      alert("Something went wrong while sharing 😢");
    } finally {
      setLoading(false);
    }
  }

  const handleCopy = async () => {
    if (shareLink) {
      await navigator.clipboard.writeText(shareLink);
      alert("📋 Link copied to clipboard!");
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <Button
        startIcon={<ShareIcon size="md" />}
        variant={isSharing ? "primary" : "secondary"}
        text={loading ? "Processing..." : isSharing ? "Unshare Brain" : "Share Brain"}
        size="md"
        onClick={handleShare}
      />

      {isSharing && shareLink && (
        <div className="flex items-center justify-between bg-gray-100 border border-gray-300 rounded-lg p-3 w-80 shadow-sm">
          <a
            href={shareLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 text-sm font-medium truncate max-w-[85%]"
          >
            {shareLink}
          </a>

          <button
            onClick={handleCopy}
            className="p-2 rounded-md hover:bg-gray-200 transition"
            title="Copy link"
          >
            <CopyIcon size={18} className="text-gray-600" />
          </button>
        </div>
      )}
    </div>
  );
}
