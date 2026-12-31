import Services from '@/components/Services';
import React from 'react';

import { pageMeta } from "../seo";

export const metadata = pageMeta({
  title: "Graphic Design Services",
  description: "Logo design, brand identity, T-shirt design, vector illustration, image to vector, packaging and print design services.",
  path: "/services",
});
const ServicePage = () => {
    return (
        <div>
            <Services/>
        </div>
    );
};

export default ServicePage;