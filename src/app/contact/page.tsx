import type { Metadata } from "next";
import { PageStub } from "@/components/shared/PageStub";

export const metadata: Metadata = { title: "Contact", description: "Contact Andras Perak." };

export default function Page() {
  return <PageStub title="Contact" next="Form, email and social links arrive in stage 5." />;
}
