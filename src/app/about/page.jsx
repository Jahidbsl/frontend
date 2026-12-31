import About from '@/components/About';
import React from 'react';

import { pageMeta } from "../seo";

export const metadata = pageMeta({
  title: "About Suraea Easmin Sahazadi",
  description: "Meet Suraea Easmin Sahazadi, a graphic designer in Bangladesh working on logos, branding and vector art.",
  path: "/about",
});
const Aboutpage = () => {
    return (
        <div>
            
            <About/>
        </div>
    );
};

export default Aboutpage;
