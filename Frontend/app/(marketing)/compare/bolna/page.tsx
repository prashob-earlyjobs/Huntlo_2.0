import { VoiceVendorCompareRoute } from "@/components/huntlo/compare/VoiceVendorComparePage";
import {
  COMPARE_BOLNA,
  compareBolnaMetadata,
} from "@/lib/compare/voiceVendorComparisons";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata = compareBolnaMetadata();

export default function CompareBolnaPage() {
  return <VoiceVendorCompareRoute content={COMPARE_BOLNA} ogImage={OG_IMAGES.compareBolna} />;
}
