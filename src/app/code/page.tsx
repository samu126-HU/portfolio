import type { Metadata } from "next";
import { PageStub } from "@/components/shared/PageStub";

export const metadata: Metadata = { title: "Code", description: "Software development projects by Andras Perak." };

export default function Page() {
  return <PageStub title="Code" next="Projects, filters and case studies arrive in stage 4." />;
}
