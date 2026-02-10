import { TwitterIcon } from "../../Icon/twitterIcon";
import { YoutubeIcon } from "../../Icon/youtubeIcon";
import { InstagramIcon } from "../../Icon/instagramIcon";
import { MediumIcon } from "../../Icon/mediumIcon";
import { LinkedinIcon } from "../../Icon/linkedinIcon";
import { GithubIcon } from "../../Icon/githubIcon";
import { RedditIcon } from "../../Icon/redditIcon";
import { SideBarItem } from "./SidebarItem";
import { BrainIcon } from "../../Icon/brainIcon";
import { useIsMobile } from "./use-mobile";

interface SideBarProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    selectedFilter: string;
    onFilterChange: (filter: string) => void;
}

export function SideBar({ isOpen, setIsOpen, selectedFilter, onFilterChange }: SideBarProps) {
    const isMobile = useIsMobile();
    
    const handleClick = (platform: string) => {
        onFilterChange(platform);
        // Close sidebar on mobile after selecting a filter
        if (isMobile) {
            setIsOpen(false);
        }
    };

    const platforms = [
        { icon: <BrainIcon />, text: "All" },
        { icon: <YoutubeIcon />, text: "YouTube" },
        { icon: <TwitterIcon />, text: "Twitter" },
        { icon: <InstagramIcon />, text: "Instagram" },
        { icon: <MediumIcon />, text: "Medium" },
        { icon: <LinkedinIcon />, text: "LinkedIn" },
        { icon: <GithubIcon />, text: "GitHub" },
        { icon: <RedditIcon />, text: "Reddit" }
    ];

    return (
        <>
            {/* Overlay for Mobile - Click to close sidebar */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-30 lg:hidden z-30 transition-opacity duration-300"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar */}
            <div className={`h-screen w-72 bg-gradient-to-br from-purple-900 via-purple-700 to-purple-950 left-0 top-0 fixed shadow-2xl flex flex-col pt-20 px-6 pb-6 overflow-y-auto z-40 transition-transform duration-300 ${
                isOpen ? "translate-x-0" : "-translate-x-full"
            }`}>
                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent mb-6"></div>

                {/* Platforms Section */}
                <div className="flex-1">
                    <h3 className="text-purple-200 text-xs font-bold uppercase tracking-widest mb-5 px-2">
                        Saved Collections
                    </h3>
                    <div className="space-y-1">
                        {platforms.map((platform, index) => (
                            <SideBarItem 
                                key={index}
                                icon={platform.icon} 
                                text={platform.text} 
                                isActive={selectedFilter === platform.text}
                                onClick={() => handleClick(platform.text)}
                            />
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <div className="border-t border-purple-600 border-opacity-40 pt-4 mt-8">
                    <p className="text-purple-300 text-xs text-center opacity-60">
                        © 2026 Second Brain
                    </p>
                </div>
            </div>
        </>
    );
}
