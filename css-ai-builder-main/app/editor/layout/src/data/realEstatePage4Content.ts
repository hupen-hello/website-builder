import categoryContentJson from "./categoryContent.json";
import type {
  AwardPage4Content,
  FaqPage4Content,
  GalleryPage4Content,
  IndustriesPage4Content,
  IndustryDetailPage4Content,
  BlogPage4Content,
  BlogDetailPage4Content,
  ContactPage4Content,
  EnquiryPage4Content,
  CareerPage4Content,
  CareerApplicationPage4Content,
  BrochurePage4Content,
  QuotePage4Content,
  MissionPage4Content,
  PartnerPage4Content,
  PricingPage4Content,
  ServicePage4Content,
  TeamPage4Content,
  TeamDetailPage4Content,
  PropertyGrid4Data,
  PropertyDetailPage4Content,
  TermsPage4Content,
  PrivacyLegalPage4Content,
  DisclaimerPage4Content,
  RefundPage4Content,
  CookiePage4Content,
  SitemapPage4Content,
  TestimonialPage4Content,
  VisionPage4Content,
} from "../types/realEstatePage4";

type VariantMap = Record<string, Record<string, unknown>>;

type CategoryContentShape = {
  categories: Record<
    string,
    {
      sections: Record<string, { variants?: VariantMap }>;
    }
  >;
};

const categoryContent = categoryContentJson as unknown as CategoryContentShape;

const getRealEstateVariants = (sectionKey: string): VariantMap =>
  categoryContent.categories.Realestate?.sections?.[sectionKey]?.variants ?? {};

const getVariant = <T>(variants: VariantMap, variantKey: string): T =>
  (variants[variantKey] ?? {}) as T;

const missionVariants = getRealEstateVariants("Mission");
const visionVariants = getRealEstateVariants("Vision");
const testimonialVariants = getRealEstateVariants("Testimonials");
const galleryVariants = getRealEstateVariants("Gallery");
const partnerVariants = getRealEstateVariants("Partners");
const awardVariants = getRealEstateVariants("Awards");
const teamVariants = getRealEstateVariants("Team");
const teamDetailVariants = getRealEstateVariants("TeamDetail");
const servicesVariants = getRealEstateVariants("Services");
const pricingVariants = getRealEstateVariants("Pricing");
const faqVariants = getRealEstateVariants("Faq");
const industriesVariants = getRealEstateVariants("Industries");
const industryDetailVariants = getRealEstateVariants("IndustryDetail");
const blogVariants = getRealEstateVariants("Blog");
const blogDetailVariants = getRealEstateVariants("BlogDetail");
const formDetailVariants = getRealEstateVariants("FormDetail");
const contactPageVariants = getRealEstateVariants("ContactPage");
const enquiryVariants = getRealEstateVariants("Enquiry");
const careersVariants = getRealEstateVariants("Careers");
const careerApplicationVariants = getRealEstateVariants("CareerApplication");
const brochureVariants = getRealEstateVariants("Brochure");
const quoteVariants = getRealEstateVariants("Quote");
const propertyGridVariants = getRealEstateVariants("PropertyGrid");
const propertyDetailVariants = getRealEstateVariants("PropertyDetail");
const termsVariants = getRealEstateVariants("Terms");
const privacyLegalVariants = getRealEstateVariants("Privacy");
const disclaimerVariants = getRealEstateVariants("Disclaimer");
const refundVariants = getRealEstateVariants("RefundPolicy");
const cookieVariants = getRealEstateVariants("CookiePolicy");
const sitemapVariants = getRealEstateVariants("Sitemap");

export const missionPage4Content: MissionPage4Content = {
  RealEstateBreadCrumb4: getVariant(missionVariants, "RealEstateBreadCrumb4"),
  RealEstateMission4: getVariant(missionVariants, "RealEstateMission4"),
  RealEstateStats3: getVariant(missionVariants, "RealEstateStats3"),
  RealEstateCtaBanner: getVariant(missionVariants, "RealEstateCtaBanner"),
};

export const visionPage4Content: VisionPage4Content = {
  RealEstateBreadCrumb4: getVariant(visionVariants, "RealEstateBreadCrumb4"),
  RealEstateVision4: getVariant(visionVariants, "RealEstateVision4"),
  RealEstateStats3: getVariant(visionVariants, "RealEstateStats3"),
  RealEstateCtaBanner: getVariant(visionVariants, "RealEstateCtaBanner"),
};

export const testimonialPage4Content: TestimonialPage4Content = {
  RealEstateBreadCrumb4: getVariant(
    testimonialVariants,
    "RealEstateBreadCrumb4",
  ),
  RealEstateTestimonialPage4: getVariant(
    testimonialVariants,
    "RealEstateTestimonialPage4",
  ),
  RealEstateStats3: getVariant(testimonialVariants, "RealEstateStats3"),
  RealEstateCtaBanner: getVariant(
    testimonialVariants,
    "RealEstateCtaBanner",
  ),
};

export const galleryPage4Content: GalleryPage4Content = {
  RealEstateBreadCrumb4: getVariant(galleryVariants, "RealEstateBreadCrumb4"),
  RealEstateGalleryPage4: getVariant(
    galleryVariants,
    "RealEstateGalleryPage4",
  ),
  RealEstateStats3: getVariant(galleryVariants, "RealEstateStats3"),
  RealEstateCtaBanner: getVariant(galleryVariants, "RealEstateCtaBanner"),
};

export const partnerPage4Content: PartnerPage4Content = {
  RealEstateBreadCrumb4: getVariant(partnerVariants, "RealEstateBreadCrumb4"),
  RealEstatePartnerPage4: getVariant(
    partnerVariants,
    "RealEstatePartnerPage4",
  ),
  RealEstateCtaBanner: getVariant(partnerVariants, "RealEstateCtaBanner"),
};

export const awardPage4Content: AwardPage4Content = {
  RealEstateBreadCrumb4: getVariant(awardVariants, "RealEstateBreadCrumb4"),
  RealEstateAwardPage4: getVariant(awardVariants, "RealEstateAwardPage4"),
};

export const teamPage4Content: TeamPage4Content = {
  RealEstateBreadCrumb4: getVariant(teamVariants, "RealEstateBreadCrumb4"),
  RealEstateTeamPage4: getVariant(teamVariants, "RealEstateTeamPage4"),
};

export const teamDetailPage4Content: TeamDetailPage4Content = {
  RealEstateBreadCrumb4: getVariant(
    teamDetailVariants,
    "RealEstateBreadCrumb4",
  ),
  RealEstateTeamDetailPage4: getVariant(
    teamDetailVariants,
    "RealEstateTeamDetailPage4",
  ),
};

export const propertyGrid4Content: PropertyGrid4Data = getVariant(
  propertyGridVariants,
  "RealEstatePropertyGrid1",
);

export const propertyDetailPage4Content: PropertyDetailPage4Content = {
  RealEstateBreadCrumb4: getVariant(
    propertyDetailVariants,
    "RealEstateBreadCrumb4",
  ),
  RealEstatePropertyDetailPage4: getVariant(
    propertyDetailVariants,
    "RealEstatePropertyDetailPage4",
  ),
};

export const termsPage4Content: TermsPage4Content = {
  RealEstateBreadCrumb4: getVariant(termsVariants, "RealEstateBreadCrumb4"),
  RealEstateTermsPage4: getVariant(termsVariants, "RealEstateTermsPage4"),
};

export const privacyPage4Content: PrivacyLegalPage4Content = {
  RealEstateBreadCrumb4: getVariant(
    privacyLegalVariants,
    "RealEstateBreadCrumb4",
  ),
  RealEstatePrivacyPage4: getVariant(
    privacyLegalVariants,
    "RealEstatePrivacyPage4",
  ),
};

export const disclaimerPage4Content: DisclaimerPage4Content = {
  RealEstateBreadCrumb4: getVariant(
    disclaimerVariants,
    "RealEstateBreadCrumb4",
  ),
  RealEstateDisclaimerPage4: getVariant(
    disclaimerVariants,
    "RealEstateDisclaimerPage4",
  ),
};

export const refundPage4Content: RefundPage4Content = {
  RealEstateBreadCrumb4: getVariant(refundVariants, "RealEstateBreadCrumb4"),
  RealEstateRefundPage4: getVariant(refundVariants, "RealEstateRefundPage4"),
};

export const cookiePage4Content: CookiePage4Content = {
  RealEstateBreadCrumb4: getVariant(cookieVariants, "RealEstateBreadCrumb4"),
  RealEstateCookiePage4: getVariant(cookieVariants, "RealEstateCookiePage4"),
};

export const sitemapPage4Content: SitemapPage4Content = {
  RealEstateBreadCrumb4: getVariant(sitemapVariants, "RealEstateBreadCrumb4"),
  RealEstateSitemapPage4: getVariant(
    sitemapVariants,
    "RealEstateSitemapPage4",
  ),
  RealEstateCtaBanner: getVariant(sitemapVariants, "RealEstateCtaBanner"),
};

export const servicePage4Content: ServicePage4Content = {
  RealEstateBreadCrumb4: getVariant(servicesVariants, "RealEstateBreadCrumb4"),
  RealEstateServicePage4: getVariant(
    servicesVariants,
    "RealEstateServicePage4",
  ),
  RealEstateCtaBanner: getVariant(servicesVariants, "RealEstateCtaBanner"),
};

export const pricingPage4Content: PricingPage4Content = {
  RealEstateBreadCrumb4: getVariant(pricingVariants, "RealEstateBreadCrumb4"),
  RealEstatePricingPage4: getVariant(
    pricingVariants,
    "RealEstatePricingPage4",
  ),
  RealEstatePricingTable4: getVariant(
    pricingVariants,
    "RealEstatePricingTable4",
  ),
  RealEstatePricingHelpBanner4: getVariant(
    pricingVariants,
    "RealEstatePricingHelpBanner4",
  ),
  RealEstateCtaBanner: getVariant(pricingVariants, "RealEstateCtaBanner"),
};

export const faqPage4Content: FaqPage4Content = {
  RealEstateBreadCrumb4: getVariant(faqVariants, "RealEstateBreadCrumb4"),
  RealEstateFaqPage4: getVariant(faqVariants, "RealEstateFaqPage4"),
  RealEstateCtaBanner: getVariant(faqVariants, "RealEstateCtaBanner"),
};

export const industriesPage4Content: IndustriesPage4Content = {
  RealEstateBreadCrumb4: getVariant(
    industriesVariants,
    "RealEstateBreadCrumb4",
  ),
  RealEstateIndustriesPage4: getVariant(
    industriesVariants,
    "RealEstateIndustriesPage4",
  ),
  RealEstateWhyPartner4: getVariant(
    industriesVariants,
    "RealEstateWhyPartner4",
  ),
  RealEstateCtaBanner: getVariant(industriesVariants, "RealEstateCtaBanner"),
};

export const industryDetailPage4Content: IndustryDetailPage4Content = {
  RealEstateBreadCrumb4: getVariant(
    industryDetailVariants,
    "RealEstateBreadCrumb4",
  ),
  RealEstateIndustryDetailPage4: getVariant(
    industryDetailVariants,
    "RealEstateIndustryDetailPage4",
  ),
  RealEstateWhyPartner4: getVariant(
    industryDetailVariants,
    "RealEstateWhyPartner4",
  ),
  RealEstateCtaBanner: getVariant(
    industryDetailVariants,
    "RealEstateCtaBanner",
  ),
};

export const blogPage4Content: BlogPage4Content = {
  RealEstateBreadCrumb4: getVariant(blogVariants, "RealEstateBreadCrumb4"),
  RealEstateBlogPage4: getVariant(blogVariants, "RealEstateBlogPage4"),
};

export const blogDetailPage4Content: BlogDetailPage4Content = {
  RealEstateBreadCrumb4: getVariant(
    blogDetailVariants,
    "RealEstateBreadCrumb4",
  ),
  RealEstateBlogDetailPage4: getVariant(
    blogDetailVariants,
    "RealEstateBlogDetailPage4",
  ),
};

export const contactPage4Content: ContactPage4Content = {
  RealEstateBreadCrumb4: getVariant(
    contactPageVariants,
    "RealEstateBreadCrumb4",
  ),
  RealEstateFormDetail4: getVariant(
    formDetailVariants,
    "RealEstateFormDetail4",
  ),
  RealEstateContactMap4: getVariant(
    contactPageVariants,
    "RealEstateContactMap4",
  ),
  RealEstateContactFeatures4: getVariant(
    contactPageVariants,
    "RealEstateContactFeatures4",
  ),
};

export const enquiryPage4Content: EnquiryPage4Content = {
  RealEstateBreadCrumb4: getVariant(enquiryVariants, "RealEstateBreadCrumb4"),
  RealEstateEnquiryPage4: getVariant(
    enquiryVariants,
    "RealEstateEnquiryPage4",
  ),
};

export const careerPage4Content: CareerPage4Content = {
  RealEstateBreadCrumb4: getVariant(careersVariants, "RealEstateBreadCrumb4"),
  RealEstateCareerPage4: getVariant(
    careersVariants,
    "RealEstateCareerPage4",
  ),
  RealEstateCareerJobs4: getVariant(
    careersVariants,
    "RealEstateCareerJobs4",
  ),
  RealEstateCareerCta4: getVariant(careersVariants, "RealEstateCareerCta4"),
};

export const careerApplicationPage4Content: CareerApplicationPage4Content = {
  RealEstateBreadCrumb4: getVariant(
    careerApplicationVariants,
    "RealEstateBreadCrumb4",
  ),
  RealEstateCareerApplicationPage4: getVariant(
    careerApplicationVariants,
    "RealEstateCareerApplicationPage4",
  ),
};

export const brochurePage4Content: BrochurePage4Content = {
  RealEstateBreadCrumb4: getVariant(
    brochureVariants,
    "RealEstateBreadCrumb4",
  ),
  RealEstateBrochurePage4: getVariant(
    brochureVariants,
    "RealEstateBrochurePage4",
  ),
};

export const quotePage4Content: QuotePage4Content = {
  RealEstateBreadCrumb4: getVariant(quoteVariants, "RealEstateBreadCrumb4"),
  RealEstateQuotePage4: getVariant(quoteVariants, "RealEstateQuotePage4"),
};

export const breadCrumb4Fields = [
  "accentColor",
  "title",
  "subtitle",
  "parentPage",
  "parentHref",
  "bgImage",
  "homeText",
  "homeHref",
] as const;

export const mission4Fields = [
  "accentColor",
  "pretitle",
  "title",
  "description",
  "values",
] as const;

export const vision4Fields = [
  "accentColor",
  "pretitle",
  "title",
  "description",
  "features",
  "image",
  "imageTitle",
  "quote",
] as const;

export const testimonialPage4Fields = ["accentColor", "testimonials"] as const;

export const galleryPage4Fields = [
  "accentColor",
  "pretitle",
  "title",
  "description",
  "items",
] as const;

export const partnerPage4Fields = [
  "accentColor",
  "pretitle",
  "title",
  "description",
  "partners",
] as const;

export const awardPage4Fields = [
  "accentColor",
  "pretitle",
  "title",
  "description",
  "awards",
] as const;

export const teamPage4Fields = [
  "accentColor",
  "pretitle",
  "title",
  "description",
  "team",
] as const;

export const teamDetailPage4Fields = [
  "accentColor",
  "name",
  "role",
  "image",
  "bio",
  "details",
  "serviceCards",
] as const;

export const servicePage4Fields = [
  "accentColor",
  "readMoreLabel",
  "services",
] as const;

export const pricingPage4Fields = [
  "accentColor",
  "pretitle",
  "title",
  "description",
  "buttonLabel",
  "plans",
] as const;

export const pricingTable4Fields = ["accentColor", "title", "rows"] as const;

export const pricingHelpBanner4Fields = [
  "accentColor",
  "title",
  "description",
  "buttonText",
  "buttonLink",
] as const;

export const stats3Fields = ["accentColor", "stats"] as const;

export const ctaBanner4Fields = [
  "accentColor",
  "title",
  "callLabel",
  "phoneNumber",
  "buttonText",
  "buttonLink",
] as const;

export const faqPage4Fields = [
  "accentColor",
  "faqList",
  "newsletterPretitle",
  "newsletterTitle",
  "newsletterPlaceholder",
  "sidebarImage",
  "sidebarImageAlt",
] as const;

export const industriesPage4Fields = [
  "accentColor",
  "pretitle",
  "title",
  "description",
  "learnMoreLabel",
  "industries",
] as const;

export const whyPartner4Fields = ["accentColor", "title", "reasons"] as const;

export const industryDetailPage4Fields = [
  "accentColor",
  "image",
  "name",
  "aboutPretitle",
  "headingSuffix",
  "description",
  "body",
  "quote",
] as const;

export const blogPage4Fields = [
  "accentColor",
  "pretitle",
  "title",
  "readMoreLabel",
  "searchPlaceholder",
  "featuredImage",
  "featuredBadge",
  "featuredTitle",
  "featuredDescription",
  "featuredButtonText",
  "featuredButtonLink",
  "recentPostsTitle",
  "categoriesTitle",
  "allPostsLabel",
  "clearFilterLabel",
  "emptyMessage",
  "blogPosts",
] as const;

export const blogDetailPage4Fields = [
  "accentColor",
  "image",
  "title",
  "badge",
  "category",
  "date",
  "author",
  "readTime",
  "excerpt",
  "body",
  "recentPostsTitle",
  "newsletterTitle",
  "newsletterDescription",
  "newsletterPlaceholder",
  "newsletterButtonText",
] as const;

export const contactForm4Fields = [
  "accentColor",
  "title",
  "desc",
  "formSubmitLabel",
  "privacyText",
  "sidebarTitle",
  "locationTitle",
  "location",
  "phoneTitle",
  "phone",
  "emailTitle",
  "email",
  "hoursTitle",
  "hours",
  "formFields",
] as const;

export const contactMap4Fields = [
  "accentColor",
  "mapEmbed",
  "overlayTitle",
  "overlayDescription",
  "directionsLabel",
  "directionsLink",
] as const;

export const contactFeatures4Fields = ["accentColor", "features"] as const;

export const enquiryPage4Fields = [
  "accentColor",
  "pretitle",
  "title",
  "description",
  "image",
  "expertTitle",
  "expertDescription",
  "formTitle",
  "formSubmitLabel",
  "contactMethodLabel",
  "consentText",
  "privacyLabel",
  "privacyHref",
  "termsLabel",
  "termsHref",
  "features",
  "highlights",
  "formFields",
  "contactMethods",
] as const;

export const careerPage4Fields = [
  "accentColor",
  "pretitle",
  "title",
  "description",
  "features",
] as const;

export const careerJobs4Fields = [
  "accentColor",
  "title",
  "description",
  "applyLabel",
  "jobs",
] as const;

export const careerCta4Fields = [
  "accentColor",
  "title",
  "subtitle",
  "description",
  "buttonText",
  "buttonLink",
  "email",
] as const;

export const careerApplication4Fields = [
  "accentColor",
  "title",
  "department",
  "location",
  "experience",
  "type",
  "posted",
  "formTitle",
  "formDescription",
  "submitLabel",
  "resumeLabel",
  "resumeHint",
  "resumeButtonLabel",
  "jobDetailsTitle",
  "whyJoinTitle",
  "helpTitle",
  "helpDescription",
  "helpEmail",
  "helpPhone",
  "successTitle",
  "successDescription",
  "closeLabel",
  "formFields",
  "reasons",
] as const;

export const brochurePage4Fields = [
  "accentColor",
  "pretitle",
  "title",
  "description",
  "formatLabel",
  "downloadLabel",
  "brochures",
] as const;

export const propertyDetailPage4Fields = [
  "accentColor",
  "title",
  "address",
  "price",
  "statusLabel",
  "shareLabel",
  "saveLabel",
  "extraPhotosCount",
  "extraPhotosLabel",
  "descriptionTitle",
  "description",
  "description2",
  "amenitiesTitle",
  "locationTitle",
  "mapImage",
  "formTitle",
  "formDescription",
  "formSubmitLabel",
  "overviewTitle",
  "helpTitle",
  "helpDescription",
  "helpPhone",
  "galleryImages",
  "stats",
  "amenities",
  "overviewItems",
  "formFields",
] as const;

export const legalPage4Fields = [
  "accentColor",
  "title",
  "onThisPageTitle",
  "helpTitle",
  "helpDescription",
  "helpButtonLabel",
  "helpHref",
  "legalSections",
] as const;

export const sitemapPage4Fields = [
  "accentColor",
  "title",
  "description",
  "groups",
] as const;

export const quotePage4Fields = [
  "accentColor",
  "pretitle",
  "title",
  "description",
  "formSubmitLabel",
  "contactMethodLabel",
  "consentText",
  "privacyLabel",
  "privacyHref",
  "termsLabel",
  "termsHref",
  "featuresTitle",
  "howItWorksPretitle",
  "features",
  "formFields",
  "contactMethods",
  "steps",
] as const;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const pickFields = (
  source: Record<string, unknown>,
  fields: readonly string[],
) =>
  Object.fromEntries(
    fields
      .filter((field) => source[field] !== undefined)
      .map((field) => [field, source[field]]),
  );

// A page wrapper receives one blob for the whole route, so each child only gets
// the fields it owns, plus anything stored under its own component name.
export const resolveChildData = <T>(
  engineData: Record<string, unknown>,
  variantKey: string,
  authored: T,
  ownedFields: readonly string[],
): T => {
  const scoped = engineData[variantKey];

  return {
    ...authored,
    ...pickFields(engineData, ownedFields),
    ...(isRecord(scoped) ? scoped : {}),
  } as T;
};
