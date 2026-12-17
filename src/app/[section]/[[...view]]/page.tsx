import Studio from "@/components/studio";

export const instant = false;

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string; view?: string[] }>;
}) {
  const { section, view } = await params;
  return <Studio section={section} view={view?.[0] ?? ""} />;
}
