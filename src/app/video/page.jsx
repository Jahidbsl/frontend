import VideoSection from '@/components/VideoSection';
import React from 'react';
import { pageMeta } from "../seo";

export const metadata = pageMeta({
  title: "Design Videos",
  description: "Watch videos of Sahazadi's graphic design work and creative process.",
  path: "/video",
});
const VideoPage = () => {
    return (
        <div>
            <VideoSection/>
        </div>
    );
};

export default VideoPage;