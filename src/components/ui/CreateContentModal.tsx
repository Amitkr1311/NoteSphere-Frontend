import { useRef, useState } from "react";
import { Button } from "./Button";
import { CrossIcon } from "./CrossIcon";
import { InputBox } from "./InputBox";
import { BACKEND_URL } from "../../config";
import axios from "axios"
import { AppDispatch } from "./store";
import { useDispatch } from "react-redux";
import { fetchContents } from "./contentSlice";

enum contentType {
    Youtube = "youtube",
    Twitter = "twitter"
}

export function CreateContentModal({open, onClose}: any) {

    const titleref = useRef<HTMLInputElement>(null);
    const linkref = useRef<HTMLInputElement>(null);
    const [type, setType] = useState(contentType.Youtube);
    const dispatch = useDispatch<AppDispatch>();

    async function addContent() {
    const title = titleref.current?.value;
    const link = linkref.current?.value;

    if (!title || !link) {
      alert("Please fill in all fields!");
      return;
    }

    try {
      await axios.post(
        `${BACKEND_URL}/api/v1/content`,
        { title, type, link },
        {
          headers: {
            Authorization: localStorage.getItem("token"),
          },
        }
      );

      // ✅ Refresh the content list immediately after adding
      dispatch(fetchContents());

      // ✅ Close the modal
      onClose();

    } catch (err) {
      console.error("Failed to add content:", err);
      alert("Something went wrong while adding content!");
    }
  }

    return <div>
        {open && (
            <div className="w-screen h-screen bg-slate-600 fixed top-0 left-0 opacity-80 flex justify-center items-center z-10">
                <div className="bg-white opacity-100 p-4 rounded-md min-w-96 z-60 relative">
                    <div className="flex justify-end mb-4">
                        <button onClick={onClose} className="cursor-pointer"> 
                            <CrossIcon />
                        </button>
                    </div>
                    <h2 className="pl-2 text-lg pb-2">Add Content</h2>
                    <div className="space-y-4 mb-4 font-medium">
                        <InputBox ref={titleref} placeholder="title" ></InputBox>
                        <InputBox ref={linkref} placeholder="link" ></InputBox>
                    </div>
                    <h1 className="pl-2 text-lg">Type</h1>
                    <div className="flex justify-around">
                        <Button size="md" text="Youtube" variant= {type===contentType.Youtube ? "primary" : "secondary"} onClick={() => setType(contentType.Youtube)}></Button>
                        <Button size="md" text="Twitter" variant= {type===contentType.Twitter ? "primary" : "secondary"} onClick={() => setType(contentType.Twitter)}></Button>
                    </div>
                    <div className="flex justify-center">
                            <Button variant="primary" size="md" text="Submit" onClick={addContent}></Button>
                    </div>
                </div>
            </div>
        )}
    </div>
}
