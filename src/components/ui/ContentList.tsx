import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchContents } from "./contentSlice";
import { RootState, AppDispatch } from "./store";
import { Card } from "./Card";

interface ContentListProps {
  filter: string;
  sortBy: string;
  searchQuery?: string;
  highlightedContentIds?: string[];
}

export function ContentList({ filter, sortBy, searchQuery = "", highlightedContentIds = [] }: ContentListProps) {
  const dispatch = useDispatch<AppDispatch>();

  // ✅ Extract Redux state
  const contents = useSelector((state: RootState) => state.content.contents);
  const status = useSelector((state: RootState) => state.content.status);
  const error = useSelector((state: RootState) => state.content.error);

  // ✅ Filter contents based on selected filter
  const filteredByType = filter === "All" 
    ? contents 
    : contents.filter(content => content.type.toLowerCase() === filter.toLowerCase());

  // ✅ Filter contents based on search query
  const filteredBySearch = searchQuery.trim() === ""
    ? filteredByType
    : filteredByType.filter(content => 
        content.title.toLowerCase().includes(searchQuery.toLowerCase())
      );

  // ✅ Sort contents based on sortBy option
  const sortedContents = [...filteredBySearch].sort((a, b) => {
    switch (sortBy) {
      case "recent":
        // Assuming newer _id means more recent (MongoDB ObjectId behavior)
        return b._id.localeCompare(a._id);
      case "oldest":
        return a._id.localeCompare(b._id);
      case "name":
        return a.title.localeCompare(b.title);
      case "type":
        return a.type.localeCompare(b.type);
      default:
        return 0;
    }
  });

  // ✅ Fetch contents on first load
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchContents());
    }
  },);

  // ✅ Handle states
  if (status === "loading")
    return <div className="text-gray-500 text-lg">Loading contents...</div>;

  if (status === "failed")
    return (
      <div className="text-red-600 font-medium">
        Error fetching contents: {error}
      </div>
    );

  if (sortedContents.length === 0)
    return (
      <div className="text-gray-500 italic text-center mt-10">
        {searchQuery.trim() !== "" 
          ? `No results found for "${searchQuery}". Try a different search!` 
          : filter === "All" 
          ? "No content added yet. ✨" 
          : `No ${filter} content found. Try adding some!`}
      </div>
    );

  return (
    <div className="flex gap-6 flex-wrap justify-start p-4 transition-all">
      {sortedContents.map((content) => {
        const isHighlighted = highlightedContentIds.includes(content._id);
        return (
          <Card 
            key={content._id} 
            _id={content._id} 
            type={content.type} 
            title={content.title} 
            link={content.link} 
            highlight={isHighlighted}
          />
        );
      })}
    </div>
  );
}
