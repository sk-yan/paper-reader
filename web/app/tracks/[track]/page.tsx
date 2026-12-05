import { notFound } from "next/navigation";
import { PaperIndexApp } from "../../components/PaperIndexApp";
import { libraryPapers } from "../../data/library";
import { paperCollections } from "../../data/collections";
import { latestDiscoverySummary } from "../../data/discovery";
import { researchTracks } from "../../lib/library";

export const dynamicParams = false;
export const generateStaticParams = () => researchTracks.map(track => ({track}));
type Props = {params: Promise<{track: string}>};
export async function generateMetadata({params}: Props) {
  return {title: `${(await params).track} · 论文精读库 | Paper Atlas`};
}
export default async function TrackPage({params}: Props) {
  const {track} = await params;
  if (track !== "ysk" && track !== "ls") notFound();
  return <PaperIndexApp papers={libraryPapers} collections={paperCollections} track={track} latestDiscovery={latestDiscoverySummary}/>;
}
