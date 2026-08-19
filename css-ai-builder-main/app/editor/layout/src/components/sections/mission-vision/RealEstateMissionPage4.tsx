"use client";

import type { SectionProps } from "../../../types/section";
import type {
  BreadCrumb4Data,
  CtaBanner4Data,
  Mission4Data,
  Stats3Data,
} from "../../../types/realEstatePage4";
import {
  breadCrumb4Fields,
  ctaBanner4Fields,
  mission4Fields,
  missionPage4Content,
  resolveChildData,
  stats3Fields,
} from "../../../data/realEstatePage4Content";

import PageHeader from "../breadcrumb/RealEstateBreadCrumb4";
import MissionValues from "./RealEstateMission4";
import StatsCounter from "../stats/RealEstateStats3";
import CtaBanner from "../csr/RealEstateCtaBanner";

export default function RealEstateMissionPage4({
  data: engineData = {},
}: SectionProps) {
  const breadcrumbData = resolveChildData<BreadCrumb4Data>(
    engineData,
    "RealEstateBreadCrumb4",
    missionPage4Content.RealEstateBreadCrumb4,
    breadCrumb4Fields,
  );
  const missionData = resolveChildData<Mission4Data>(
    engineData,
    "RealEstateMission4",
    missionPage4Content.RealEstateMission4,
    mission4Fields,
  );
  const statsData = resolveChildData<Stats3Data>(
    engineData,
    "RealEstateStats3",
    missionPage4Content.RealEstateStats3,
    stats3Fields,
  );
  const bannerData = resolveChildData<CtaBanner4Data>(
    engineData,
    "RealEstateCtaBanner",
    missionPage4Content.RealEstateCtaBanner,
    ctaBanner4Fields,
  );

  return (
    <main className="bg-white text-[#141414]">
      <PageHeader data={breadcrumbData} />
      <MissionValues data={missionData} />
      <StatsCounter data={statsData} />
      <CtaBanner data={bannerData} />
    </main>
  );
}
