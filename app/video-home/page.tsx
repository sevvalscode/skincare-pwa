import { existsSync } from "node:fs";
import path from "node:path";
import VideoHomeStory from "@/components/VideoHomeStory";

const VIDEO_PATH = "/videos/serum-home.mp4";

export default function VideoHomePage() {
  const videoExists = existsSync(
    path.join(process.cwd(), "public", "videos", "serum-home.mp4"),
  );

  return <VideoHomeStory videoPath={VIDEO_PATH} videoExists={videoExists} />;
}
