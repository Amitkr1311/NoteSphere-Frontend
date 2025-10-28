import { Logo } from "../../Icon/logo";
import { TwitterIcon } from "../../Icon/twitterIcon";
import { YoutubeIcon } from "../../Icon/youtubeIcon";
import { SideBarItem } from "./SidebarItem";

export function SideBar() {

    // TODO- handle the tags
    const handleClick = () => {
       window.location.href = "/dashboard"; 
    };
    return (
        <div className="h-screen w-72 bg-white left-0 top-0 border-r border-gray-300 fixed shadow-md flex flex-col p-6">
            <div className="pr-2 pb-8 flex items-center text-2xl text-purple-800">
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
