import { ShareIcon } from "../../Icon/ShareIcon";
import { DocumentIcon } from "../../Icon/DocumentIcon";
import { DeleteIcon } from "../../Icon/DeleteIcon";
import { YoutubeIcon } from "../../Icon/youtubeIcon";
import { TwitterIcon } from "../../Icon/twitterIcon";
import { InstagramIcon } from "../../Icon/instagramIcon";
import { MediumIcon } from "../../Icon/mediumIcon";
import { LinkedinIcon } from "../../Icon/linkedinIcon";
import { GithubIcon } from "../../Icon/githubIcon";
import { RedditIcon } from "../../Icon/redditIcon";
import { Toast } from "./Toast";
import axios from "axios";
import { BACKEND_URL } from "../../config";
import { useDispatch } from "react-redux";
import { AppDispatch } from "./store";
import { fetchContents } from "./contentSlice";
import { useState, useEffect, useRef } from "react";

// ✅ Extended props — include _id for deletion
interface cardProps {
  _id: string;
  title: string;
  link: string;
  type: "youtube" | "twitter" | "instagram" | "medium" | "linkedin" | "github" | "reddit";
  readOnly?: boolean;
  highlight?: boolean;
}

interface ToastState {
  show: boolean;
  message: string;
  type: "success" | "error";
}

export function Card({ _id, title, link, type, readOnly = false, highlight = false }: cardProps) {
  const dispatch = useDispatch<AppDispatch>();
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState<ToastState>({ show: false, message: "", type: "success" });
  const twitterContainerRef = useRef<HTMLDivElement>(null);

  // ✅ Process Twitter widget when tweet link changes
  useEffect(() => {
    if (type === "twitter" && twitterContainerRef.current && (window as any).twttr?.widgets) {
      (window as any).twttr.widgets.load();
    }
  }, [link, type]);

  // Defensive checks
  const safeLink = link ?? "";
  
  // Type checks for each social media
  const isYouTube = type === "youtube";
  const isTwitter = type === "twitter";
  const isInstagram = type === "instagram";
  const isMedium = type === "medium";
  const isLinkedIn = type === "linkedin";
  const isGithub = type === "github";
  const isReddit = type === "reddit";

  // ✅ Extract YouTube video ID and create proper embed URL
  const getYouTubeEmbedLink = (url: string) => {
    let videoId = "";
    
    // Handle youtu.be/VIDEO_ID format
    if (url.includes("youtu.be/")) {
      videoId = url.split("youtu.be/")[1]?.split(/[?&]/)[0] || "";
    }
    // Handle youtube.com/watch?v=VIDEO_ID format
    else if (url.includes("watch?v=")) {
      videoId = url.split("watch?v=")[1]?.split("&")[0] || "";
    }
    // Handle youtube.com/embed/VIDEO_ID format (already embedded)
    else if (url.includes("youtube.com/embed/")) {
      return url;
    }
    
    return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
  };

  const youtubeEmbedLink = getYouTubeEmbedLink(safeLink);

  const twitterLink = safeLink.includes("x.com")
    ? safeLink.replace("x.com", "twitter.com")
    : safeLink;


  // Get the appropriate icon based on type
  const getTypeIcon = () => {
    switch(type) {
      case "youtube":
        return <YoutubeIcon />;
      case "twitter":
        return <TwitterIcon />;
      case "instagram":
        return <InstagramIcon />;
      case "medium":
        return <MediumIcon />;
      case "linkedin":
        return <LinkedinIcon />;
      case "github":
        return <GithubIcon />;
      case "reddit":
        return <RedditIcon />;
      default:
        return <DocumentIcon />;
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await axios.delete(`${BACKEND_URL}/api/v1/content`, {
        data: { contentId: _id },
        headers: {
          Authorization: localStorage.getItem("token") || "",
        },
      });

      // Show success toast
      setToast({ show: true, message: "Content deleted successfully!", type: "success" });
      
      // 🔁 Refresh content list after deletion
      dispatch(fetchContents());
    } catch (err) {
      console.error("❌ Error deleting content:", err);
      setToast({ show: true, message: "Failed to delete content", type: "error" });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      className={`relative bg-white p-6 rounded-xl border border-gray-200 shadow-md max-w-96 min-h-56 min-w-72 flex flex-col transition-all duration-300 
      hover:shadow-lg hover:scale-[1.02] ${
        deleting ? "opacity-50 pointer-events-none" : ""
      } ${
        highlight ? "ring-2 ring-purple-500/60 border-purple-400 shadow-purple-200" : ""
      }`}
    >
      {/* ===== Header Section ===== */}
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2 text-md">
          <div className="text-gray-500">
            {getTypeIcon()}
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

          {/* ✅ Delete button - only show if not in read-only mode */}
          {!readOnly && (
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="text-gray-500 p-1 rounded-md hover:text-red-700 hover:-translate-y-0.5 transition-all cursor-pointer"
              title="Delete Content"
            >
              <DeleteIcon />
            </button>
          )}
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
          <div ref={twitterContainerRef} className="w-72 h-48 overflow-auto rounded-md border border-gray-100">
            <blockquote className="twitter-tweet">
              <a href={twitterLink}></a>
            </blockquote>
          </div>
        )}

        {isInstagram && safeLink && (
          <div className="w-full h-full flex flex-col justify-center items-center gap-3 p-6 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-lg">
            <div className="text-white text-7xl drop-shadow-lg">
              {getTypeIcon()}
            </div>
            <p className="text-white font-semibold text-center text-sm">Instagram Post</p>
            <a 
              href={safeLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white text-purple-600 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors"
            >
              View on Instagram
            </a>
          </div>
        )}

        {isMedium && safeLink && (
          <div className="w-full h-full flex flex-col justify-center items-center gap-3 p-6 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg">
            <div className="text-white text-7xl drop-shadow-lg">
              {getTypeIcon()}
            </div>
            <p className="text-white font-semibold text-center text-sm">Medium Article</p>
            <a 
              href={safeLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white text-gray-900 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors"
            >
              Read on Medium
            </a>
          </div>
        )}

        {isLinkedIn && safeLink && (
          <div className="w-full h-full flex flex-col justify-center items-center gap-3 p-6 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg">
            <div className="text-white text-7xl drop-shadow-lg">
              {getTypeIcon()}
            </div>
            <p className="text-white font-semibold text-center text-sm">LinkedIn Post</p>
            <a 
              href={safeLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white text-blue-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors"
            >
              View on LinkedIn
            </a>
          </div>
        )}

        {isGithub && safeLink && (
          <div className="w-full h-full flex flex-col justify-center items-center gap-3 p-6 bg-gradient-to-br from-gray-700 via-gray-800 to-black rounded-lg">
            <div className="text-white text-7xl drop-shadow-lg">
              {getTypeIcon()}
            </div>
            <p className="text-white font-semibold text-center text-sm">GitHub Repository</p>
            <a 
              href={safeLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white text-gray-900 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors"
            >
              View on GitHub
            </a>
          </div>
        )}

        {isReddit && safeLink && (
          <div className="w-full h-full flex flex-col justify-center items-center gap-3 p-6 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg">
            <div className="text-white text-7xl drop-shadow-lg">
              {getTypeIcon()}
            </div>
            <p className="text-white font-semibold text-center text-sm">Reddit Post</p>
            <a 
              href={safeLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white text-orange-600 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors"
            >
              View on Reddit
            </a>
          </div>
        )}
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
  );
}
