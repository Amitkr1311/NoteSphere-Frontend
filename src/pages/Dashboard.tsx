import { useState } from "react";
import { Button } from "../components/ui/Button"
import { CreateContentModal } from "../components/ui/CreateContentModal";
import { PlusIcon } from "../Icon/PlusIcon"
import { ShareIcon } from "../Icon/ShareIcon"
import { SideBar } from "../components/ui/Sidebar";
import { ContentList } from "../components/ui/ContentList";
import { RecoilRoot } from "recoil";
import { useFetchContents } from "../components/ui/GetContents/useFetchContent";


export function DashBoard() {
  const [modelOpen, setModelOpen] = useState(false);
  //const content = ContentList();
  useFetchContents();

  return (
    <div>
      <SideBar />
      <div className="pl-8 min-h-screen flex flex-col gap-4 ml-72 bg-gray-100">
        <CreateContentModal open={modelOpen} onClose={() => {
          setModelOpen(false);
        }}/>
        {/* Button Row */}
        <div className="flex gap-4 mb-4 justify-end">
          <Button 
            startIcon={<PlusIcon size="md"/>}
            variant="primary"
            text="Add content"
            size="md"
            onClick={() => {setModelOpen(true)}}
          />
          <Button 
            startIcon={<ShareIcon size="md"/>}
            variant="secondary"
            text="Share brain"
            size="md"
            onClick={() => {}}
          />
        </div>

        <div className="flex gap-6 flex-wrap justify-start">
          <RecoilRoot>
            <ContentList />
          </RecoilRoot>
        </div>
      </div>
    </div>
  );
}
