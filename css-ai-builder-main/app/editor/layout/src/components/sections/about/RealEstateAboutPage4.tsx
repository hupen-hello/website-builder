"use client";

import type { SectionProps } from "../../../types/section";

import categoryData from "../../../data/categoryContent.json";

import PageHeader from "../breadcrumb/RealEstateBreadCrumb4";
import AboutIntro from "./RealEstateAbout4";
import MissionVision from "../mission-vision/RealEstateMissionVision4";
import FeatureCards from "../features/RealEstateFeatures4";
import AgentGrid from "../team/RealEstateTeam4";
import CtaBanner from "../csr/RealEstateCtaBanner";



export default function RealEstateAboutPage4({ data: engineData = {} }: SectionProps) {

    const myData = categoryData.categories.Realestate.sections.About.variants.RealEstateAboutPage4 || {};

    const breadcrumbData = { ...engineData, ...myData };

    return (
        <main className="bg-white text-[#141414]">
            <PageHeader data={breadcrumbData} />


            <AboutIntro data={engineData} />
            <MissionVision data={breadcrumbData} />
            <FeatureCards data={breadcrumbData} />
            <AgentGrid data={breadcrumbData} />
            <CtaBanner data={engineData} />
        </main>
    );
}
