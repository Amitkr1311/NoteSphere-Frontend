import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchContents } from "./contentSlice";
import { RootState, AppDispatch } from "./store";
import { Card } from "./Card";

export function ContentList() {
  const dispatch = useDispatch<AppDispatch>();

  // ✅ Extract Redux state
  const contents = useSelector((state: RootState) => state.content.contents);
  const status = useSelector((state: RootState) => state.content.status);
  const error = useSelector((state: RootState) => state.content.error);

  // ✅ Fetch contents on first load or when user logs in again
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchContents());
    }
  }, [status, dispatch]);

  // ✅ Optional: Refetch when content list becomes empty after a delete
  useEffect(() => {
    if (status === "succeeded" && contents.length === 0) {
      dispatch(fetchContents());
    }
  }, [contents.length, status, dispatch]);

  // ✅ Handle states
  if (status === "loading")
    return <div className="text-gray-500 text-lg">Loading contents...</div>;

  if (status === "failed")
    return (
      <div className="text-red-600 font-medium">
        Error fetching contents: {error}
      </div>
    );

  if (contents.length === 0)
    return (
      <div className="text-gray-500 italic text-center mt-10">
        No content added yet. ✨
      </div>
    );

  // ✅ Render list
  return (
    <div className="flex gap-6 flex-wrap justify-start p-4 transition-all">
      {contents.map(({ _id, type, title, link }) => (
        <Card key={_id} _id={_id} type={type} title={title} link={link} />
      ))}
    </div>
  );
}
