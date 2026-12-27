import type { Metadata } from "next";
import { PageStub } from "@/components/shared/PageStub";

export const metadata: Metadata = { title: "Visual", description: "Photography and video by Andras Perak." };

export default function Page() {
  return <PageStub title="Visual" next="Showreel, featured shoots and gallery arrive in stage 3." />;
}
