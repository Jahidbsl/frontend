import Contact from '@/components/Contact';
import React from 'react';

import { pageMeta } from "../seo";

export const metadata = pageMeta({
  title: "Contact a Graphic Designer",
  description: "Contact Sahazadi about your logo, branding, image to vector, T-shirt, packaging or print design project.",
  path: "/contact",
});
const ContactPage = () => {
    return (
        <div>
            <Contact/>
        </div>
    );
};

export default ContactPage;
