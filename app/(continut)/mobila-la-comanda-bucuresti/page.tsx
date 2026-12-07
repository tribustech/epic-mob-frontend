import { ServiceView } from "@/components/content/service-view";
import { serviceMetadata } from "@/lib/content/metadata";
import { servicePage } from "@/lib/content/services";

// the shop models on the page are priced by the CRM (cached 10 minutes), like /magazin
export const revalidate = 600;

const page = servicePage("mobila-la-comanda-bucuresti")!;

export const metadata = serviceMetadata(page);

export default function Page() {
  return <ServiceView page={page} />;
}
