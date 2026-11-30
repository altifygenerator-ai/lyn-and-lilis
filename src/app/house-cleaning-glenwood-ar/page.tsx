import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocationLandingPage from "@/components/LocationLandingPage";
import { locations } from "@/data/locations";

const location = locations.find((item) => item.slug === "glenwood-ar");

export const metadata: Metadata = {
  title: "House Cleaning in Glenwood, AR | Regular & Deep Cleans",
  description:
    "Local Glenwood, Arkansas house cleaners for weekly or biweekly cleaning, deep cleans, cabins and Caddo River rental turnovers. Call 870-260-4536 for a quote.",
  alternates: {
    canonical: "/house-cleaning-glenwood-ar",
  },
};

export default function GlenwoodCleaningPage() {
  if (!location) notFound();

  return <LocationLandingPage location={location} />;
}