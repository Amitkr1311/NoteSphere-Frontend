import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { BACKEND_URL } from "../../config";

interface Content {
  _id: string;
  title: string;
  link: string;
  type: "youtube" | "twitter" | "instagram" | "medium" | "linkedin" | "github" | "reddit";
  userId?: {
    _id: string;
    username: string;
  };
}

interface ContentState {
  contents: Content[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: ContentState = {
  contents: [],
  status: "idle",
  error: null,
};

// Async thunk to fetch data
export const fetchContents = createAsyncThunk("content/fetchContents", async () => {
  const token = localStorage.getItem("token") || "";
  const response = await axios.get<{ content: Content[] }>(`${BACKEND_URL}/api/v1/content`, {
    headers: { Authorization: token },
  });
  console.log("📦 Fetched contents from API:", response.data.content);
  return response.data.content;
});

const contentSlice = createSlice({
  name: "content",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchContents.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchContents.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.contents = action.payload;
        console.log("✅ Contents stored in Redux:", action.payload);
      })
      .addCase(fetchContents.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Failed to fetch content";
      });
  },
});

export default contentSlice.reducer;
