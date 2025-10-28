import { ReactElement } from "react";

interface sideBarProps {
    icon : ReactElement
    text : string
    onClick? : () => void
}


export function SideBarItem({icon, text, onClick}:sideBarProps) {
    return <div className="flex items-center text-gray-700 text-md transition delay-150 duration-300 ease-in-out rounded-2xl cursor-pointer pl-12 pb-1 pt-1 hover:bg-gray-200 hover:-translate-y-1 scale-110" onClick={onClick}>
        <div className="p-2">
            {icon}
        </div>
        <div className="font-bold">
            {text}
        </div>
    </div>
}