import MockupSection from '@/components/MockupSection';
import React from 'react';

import { pageMeta } from "../seo";

export const metadata = pageMeta({
  title: "Design Mockups",
  description: "See Sahazadi's logo, branding, apparel and packaging designs presented on mockups.",
  path: "/mocup",
});
const MocupPage = () => {
    return (
        <div>
            <MockupSection/>
        </div>
    );
};

export default MocupPage;