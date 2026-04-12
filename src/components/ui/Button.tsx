import type { ReactElement } from "react";

interface ButtonProps {
    variant    :  "primary" | "secondary" | "destructive";
    size       :  "md" | "sm" | "lg";
    text       :  string;
    startIcon? :  ReactElement;
    endIcon?    :  ReactElement;
    onClick?    :  () => void;
    disabled?   :  boolean;
}

const variantStyles = {
    "primary"    :  "bg-purple-600 text-white",
    "secondary"  :  "bg-purple-300 text-purple-600",
    "destructive":  ""
}

const sizeStyles = {
    "sm"       : "text-sm py-2 px-2",
    "md"       : "text-md py-2 px-4",
    "lg"       : "text-lg py-4 px-6"
}

const defaultStyles = "rounded-md m-2 flex items-center justify-center font-normal cursor-pointer";

export const Button = (props: ButtonProps) => {
    const className = `${variantStyles[props.variant]} ${sizeStyles[props.size]} ${defaultStyles} ${props.disabled ? "opacity-60 cursor-not-allowed" : "hover:opacity-90 active:scale-95"}`;
    
    return (
        <button className={className} onClick={props.onClick} disabled={props.disabled}>
            {/* {props.startIcon ? <div className="mr-1" >{props.startIcon}</div> : null} */}
            {props.startIcon ? <div className={props.text ? "mr-2" : ""}>{props.startIcon}</div> : null}
            {props.text} 
            {props.endIcon ? <div className={props.text ? "mr-2" : ""} >{props.endIcon}</div> : null}
        </button>
    )
}

//<Button variant="primary" size="md" text={"Add Content"} onClick={()=> {}}></Button>