import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Card } from "../components/ui/Card";
import { BACKEND_URL } from "../config";

interface Content {
  _id: string;
  title: string;
  link: string;
  type: "youtube" | "twitter" | "instagram" | "medium" | "linkedin" | "github" | "reddit";
}

export function SharedBrain() {
  const { shareLink } = useParams<{ shareLink: string }>();
  const [username, setUsername] = useState<string>("");
  const [contents, setContents] = useState<Content[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSharedContent = async () => {
      try {
        const res = await axios.get(
          `${BACKEND_URL}/api/v1/brain/${shareLink}`
        );
        setUsername(res.data.username);
        setContents(res.data.contents || []);
      } catch (err: unknown) {
        setError(
          (err as { response?: { data?: { message?: string } } }).response?.data?.message || "Failed to fetch shared content"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSharedContent();
  }, [shareLink]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-500 text-lg">
        Loading shared content...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen text-red-600 font-semibold text-lg">
        {error}
      </div>
    );
  }

  return (
    <div className="p-10 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
        🧠 {username}'s Shared Brain
      </h1>

      {contents.length === 0 ? (
        <p className="text-center text-gray-500 mt-10">
          No shared content available.
        </p>
      ) : (
        <div className="flex flex-wrap gap-6 justify-center">
          {contents.map((content) => (
            <Card
              key={content._id}
              _id={content._id}
              type={content.type}
              title={content.title}
              link={content.link}
              readOnly={true}
            />
          ))}
        </div>
      )}
    </div>
  );
}
