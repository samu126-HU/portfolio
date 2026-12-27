import type { Metadata } from "next";
import { PageStub } from "@/components/shared/PageStub";

export const metadata: Metadata = { title: "About", description: "About Andras Perak." };

export default function Page() {
  return <PageStub title="About" next="Bio, portrait and CV download arrive in stage 5." />;
}
