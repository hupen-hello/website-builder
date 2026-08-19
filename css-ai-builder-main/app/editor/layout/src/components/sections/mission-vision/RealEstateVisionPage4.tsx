"use client";

import type { SectionProps } from "../../../types/section";
import type {
  BreadCrumb4Data,
  CtaBanner4Data,
  Stats3Data,
  Vision4Data,
} from "../../../types/realEstatePage4";
import {
  breadCrumb4Fields,
  ctaBanner4Fields,
  resolveChildData,
  stats3Fields,
  vision4Fields,
  visionPage4Content,
} from "../../../data/realEstatePage4Content";

import PageHeader from "../breadcrumb/RealEstateBreadCrumb4";
import VisionOverview from "./RealEstateVision4";
import StatsCounter from "../stats/RealEstateStats3";
import CtaBanner from "../csr/RealEstateCtaBanner";

export default function RealEstateVisionPage4({
  data: engineData = {},
}: SectionProps) {
  const breadcrumbData = resolveChildData<BreadCrumb4Data>(
    engineData,
    "RealEstateBreadCrumb4",
    visionPage4Content.RealEstateBreadCrumb4,
    breadCrumb4Fields,
  );
  const visionData = resolveChildData<Vision4Data>(
    engineData,
    "RealEstateVision4",
    visionPage4Content.RealEstateVision4,
    vision4Fields,
  );
  const statsData = resolveChildData<Stats3Data>(
    engineData,
    "RealEstateStats3",
    visionPage4Content.RealEstateStats3,
    stats3Fields,
  );
  const bannerData = resolveChildData<CtaBanner4Data>(
    engineData,
    "RealEstateCtaBanner",
    visionPage4Content.RealEstateCtaBanner,
    ctaBanner4Fields,
  );

  return (
    <main className="bg-white text-[#141414]">
      <PageHeader data={breadcrumbData} />
      <VisionOverview data={visionData} />
      <StatsCounter data={statsData} />
      <CtaBanner data={bannerData} />
    </main>
  );
}
