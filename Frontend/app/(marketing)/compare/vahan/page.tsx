import { VoiceVendorCompareRoute } from "@/components/huntlo/compare/VoiceVendorComparePage";
import {
  COMPARE_VAHAN,
  compareVahanMetadata,
} from "@/lib/compare/voiceVendorComparisons";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata = compareVahanMetadata();

export default function CompareVahanPage() {
  return <VoiceVendorCompareRoute content={COMPARE_VAHAN} ogImage={OG_IMAGES.compareVahan} />;
}
