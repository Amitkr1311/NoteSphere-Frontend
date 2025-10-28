import { Logo } from "../../Icon/logo";
import { TwitterIcon } from "../../Icon/twitterIcon";
import { YoutubeIcon } from "../../Icon/youtubeIcon";
import { SideBarItem } from "./SidebarItem";

export function SideBar() {

    const handleClick = () => {
       window.location.href = "https://www.google.com";
    };
    return (
        <div className="h-screen w-72 bg-white left-0 top-0 border-r border-gray-300 fixed shadow-md flex flex-col p-6">
            <div className="pr-2 flex items-center text-2xl pb-2 text-purple-800">
                <Logo />
                <div className="pl-2  text-gray-700">
                Second Brain
                </div>
            </div>
        <div>
            <SideBarItem icon={<TwitterIcon />} text="Twitter" onClick={handleClick}/>
        </div>
        <div>
            <SideBarItem icon={<YoutubeIcon />} text="Youtube"/>
        </div>
        </div>
    );
}
