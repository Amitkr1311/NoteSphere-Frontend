import { useEffect } from "react";
import axios from "axios";
import { useSetRecoilState } from "recoil";
import { BACKEND_URL } from "../../../config";
import { Content, contentsState } from "./contentState";

export function useFetchContents() {
  const setContents = useSetRecoilState(contentsState);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return;

    axios
      .get<{ content: Content[] }>(`${BACKEND_URL}/api/v1/content`, {
        headers: { Authorization: token },
      })
      .then((response) => {
        setContents(response.data.content);
      })
      .catch((error) => {
        console.error("Failed to fetch content:", error);
        setContents([]); // fallback empty
      });
  }, [setContents, token]);
}
