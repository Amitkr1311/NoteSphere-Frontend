import { useRecoilValue } from "recoil";
import { Card } from "./Card";
import { contentsState } from "./GetContents/contentState";

export function ContentList() {
  const contents = useRecoilValue(contentsState);

  return (
    <div className="flex gap-6 flex-wrap justify-start">
      {contents.map(({ type, title, link }, index) => (
        <Card key={index} type={type} title={title} link={link} />
      ))}
    </div>
  );
}
