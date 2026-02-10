import { ReactElement } from "react";

interface sideBarProps {
    icon : ReactElement
    text : string
    onClick? : () => void
    isActive?: boolean
}


export function SideBarItem({icon, text, onClick, isActive = false}:sideBarProps) {
    return (
        <button 
            onClick={onClick}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-200 active:scale-95 group ${
                isActive 
                    ? "bg-gradient-to-r from-purple-600 to-purple-500 shadow-lg text-white" 
                    : "text-purple-100 hover:bg-gradient-to-r hover:from-purple-600 hover:to-purple-500 hover:bg-opacity-40 hover:shadow-md"
            }`}
        >
            <div className={`flex-shrink-0 text-lg transition-all duration-200 ${
                isActive 
                    ? "text-white scale-110" 
                    : "text-purple-200 group-hover:text-white group-hover:scale-110"
            }`}>
                {icon}
            </div>
            <span className={`flex-1 text-left text-sm font-medium transition-colors duration-200 ${
                isActive ? "text-white font-semibold" : "text-purple-100 group-hover:text-white"
            }`}>
                {text}
            </span>
            <div className={`transition-all duration-200 ${
                isActive 
                    ? "text-white opacity-100 translate-x-0" 
                    : "text-purple-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-1"
            }`}>
                →
            </div>
        </button>
    );
}