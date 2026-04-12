import { useState } from "react";
import { CreateContentModal } from "../components/ui/CreateContentModal";
import { ChatModal } from "../components/ui/ChatModal";
import { SideBar } from "../components/ui/Sidebar";
import { Navbar } from "../components/ui/Navbar";
import { ContentList } from "../components/ui/ContentList";

export function DashBoard() {
  const [modelOpen, setModelOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [sortBy, setSortBy] = useState("recent");
  const [searchQuery, setSearchQuery] = useState("");
  const [highlightedContentIds, setHighlightedContentIds] = useState<string[]>([]);

  return (
    <div className="flex flex-col">
      <Navbar 
        isOpen={sidebarOpen} 
        setIsOpen={setSidebarOpen}
        onAddContent={() => setModelOpen(true)}
        onOpenChat={() => setChatOpen(true)}
        sortBy={sortBy}
        onSortChange={setSortBy}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <div className="flex flex-1">
        <SideBar 
          isOpen={sidebarOpen} 
          setIsOpen={setSidebarOpen}
          selectedFilter={selectedFilter}
          onFilterChange={setSelectedFilter}
        />
        <div className={`flex-1 min-h-screen flex flex-col gap-4 bg-gray-100 transition-all duration-300 pt-20 px-8 ${sidebarOpen ? "ml-72" : "ml-0"}`}>
          <CreateContentModal open={modelOpen} onClose={() => {
            setModelOpen(false);
          }}/>
          <ChatModal
            isOpen={chatOpen}
            onClose={() => setChatOpen(false)}
            onMatchedContentIds={setHighlightedContentIds}
          />

          <div className="flex gap-6 flex-wrap justify-start pr-8">
            <ContentList
              filter={selectedFilter}
              sortBy={sortBy}
              searchQuery={searchQuery}
              highlightedContentIds={highlightedContentIds}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
