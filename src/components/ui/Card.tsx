import { ShareIcon } from "../../Icon/ShareIcon";
import { DocumentIcon } from "../../Icon/DocumentIcon";
import { DeleteIcon } from "../../Icon/DeleteIcon";
import axios from "axios";
import { BACKEND_URL } from "../../config";
import { useDispatch } from "react-redux";
import { AppDispatch } from "./store";
import { fetchContents } from "./contentSlice";
import { useState } from "react";

// ✅ Extended props — include _id for deletion
interface cardProps {
  _id: string;
  title: string;
  link: string;
  type: "youtube" | "twitter";
}

export function Card({ _id, title, link, type }: cardProps) {
  const dispatch = useDispatch<AppDispatch>();
  const [deleting, setDeleting] = useState(false);

  // Defensive checks
  const safeLink = link ?? "";
  const isYouTube = type === "youtube";
  const isTwitter = type === "twitter";

  // ✅ Cleanly handle embed and link safety
  const youtubeEmbedLink = safeLink.includes("watch?v=")
    ? safeLink.replace("watch?v=", "embed/")
    : safeLink;

  const twitterLink = safeLink.includes("x.com")
    ? safeLink.replace("x.com", "twitter.com")
    : safeLink;

  // ✅ Delete handler
  const handleDelete = async () => {
    const confirmDelete = window.confirm("🗑️ Are you sure you want to delete this content?");
    if (!confirmDelete) return;

    try {
      setDeleting(true);
      await axios.delete(`${BACKEND_URL}/api/v1/content`, {
        data: { contentId: _id },
        headers: {
          Authorization: localStorage.getItem("token") || "",
        },
      });

      // 🔁 Refresh content list after deletion
      dispatch(fetchContents());
    } catch (err) {
      console.error("❌ Error deleting content:", err);
      alert("Failed to delete content");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      className={`relative bg-white p-6 rounded-xl border border-gray-200 shadow-md max-w-96 min-h-56 min-w-72 flex flex-col transition-all duration-300 
      hover:shadow-lg hover:scale-[1.02] ${
        deleting ? "opacity-50 pointer-events-none" : ""
      }`}
    >
      {/* ===== Header Section ===== */}
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2 text-md">
          <div className="text-gray-500">
            <DocumentIcon />
          </div>

          {/* ✅ Styled title box */}
          <div
            className="text-gray-800 font-semibold text-lg px-3 py-1 rounded-md 
            hover:bg-gray-100 hover:shadow-sm transition-all duration-200 
            cursor-default select-none tracking-wide"
          >
            {title || "Untitled"}
          </div>
        </div>

        <div className="flex items-center gap-1">
          {/* ✅ Share button */}
          {safeLink && (
            <button
              className="text-gray-500 p-1 rounded-md hover:text-blue-700 hover:-translate-y-0.5 transition-all"
              title="Open Link"
            >
              <a href={safeLink} target="_blank" rel="noopener noreferrer">
                <ShareIcon size="md" />
              </a>
            </button>
          )}

          {/* ✅ Delete button */}
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="text-gray-500 p-1 rounded-md hover:text-red-700 hover:-translate-y-0.5 transition-all"
            title="Delete Content"
          >
            <DeleteIcon />
          </button>
        </div>
      </div>

      {/* ===== Content Section ===== */}
      <div className="relative w-full flex-1 overflow-hidden flex flex-col justify-center items-center">
        {isYouTube && safeLink && (
          <div className="w-72 h-48 rounded-md overflow-hidden shadow-sm">
            <iframe
              className="w-full h-full"
              src={youtubeEmbedLink}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        )}

        {isTwitter && safeLink && (
          <div className="w-72 h-48 overflow-auto rounded-md border border-gray-100">
            <blockquote className="twitter-tweet">
              <a href={twitterLink}></a>
            </blockquote>
          </div>
        )}
      </div>
    </div>
  );
}
