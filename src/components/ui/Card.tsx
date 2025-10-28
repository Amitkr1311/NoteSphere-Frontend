import { ShareIcon } from "../../Icon/ShareIcon";

interface cardProps {
    title : string;
    link  : string;
    type  : "youtube" | "twitter"
}

export function Card({title, link, type}: cardProps) {
    return (
        <div className="bg-white p-6 rounded-md border border-gray-200 shadow-md max-w-96 min-h-56 min-w-72 flex flex-col">
            {/* Header section */}
            <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2 text-md">
                    <div className="text-gray-500">
                        <ShareIcon size="md" />
                    </div>
                    <div className="text-gray-500">
                        {title}
                    </div>
                </div>
        
                <div className="flex items-center gap-2">
                    <div className="text-gray-500 cursor-pointer hover:text-gray-700">
                        <a href={link} target="_blank" rel="noopener noreferrer">
                            <ShareIcon size="md" />
                        </a>
                    </div>
                    <div className="text-gray-500 cursor-pointer hover:text-gray-700">
                        <ShareIcon size="md" />
                    </div>
                </div>
            </div>
            
            {/* Content section */}
            <div className="relative w-full flex-1 overflow-hidden flex flex-col justify-center items-center">
                {type === "youtube" && (
                    <div className="w-72 h-48 rounded-md overflow-hidden">
                        <iframe
                            className="w-full h-full"
                            src={link.replace("watch?v=", "embed/")}
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        />
                    </div>
                )}
                {type === "twitter" && (
                    <div className="w-72 h-48 overflow-auto rounded-md">
                        <blockquote className="twitter-tweet">
                            <a href={link.replace("x.com", "twitter.com")}></a>
                        </blockquote>
                    </div>
                )}
            </div>
        </div>
    );
}
