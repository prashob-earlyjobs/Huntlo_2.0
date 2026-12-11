import { VoiceVendorCompareRoute } from "@/components/huntlo/compare/VoiceVendorComparePage";
import {
  COMPARE_JIVIKA,
  compareJivikaMetadata,
} from "@/lib/compare/voiceVendorComparisons";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata = compareJivikaMetadata();

export default function CompareJivikaPage() {
  return <VoiceVendorCompareRoute content={COMPARE_JIVIKA} ogImage={OG_IMAGES.compareJivika} />;
}
