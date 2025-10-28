import { atom } from "recoil";

export interface Content {
  type: "youtube" | "twitter";
  title: string;
  link: string;
}

export const contentsState = atom<Content[]>({
  key: "contentsState",
  default: [],
});
