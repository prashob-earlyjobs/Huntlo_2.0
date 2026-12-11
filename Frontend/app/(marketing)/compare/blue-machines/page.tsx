import { VoiceVendorCompareRoute } from "@/components/huntlo/compare/VoiceVendorComparePage";
import {
  COMPARE_BLUE_MACHINES,
  compareBlueMachinesMetadata,
} from "@/lib/compare/voiceVendorComparisons";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata = compareBlueMachinesMetadata();

export default function CompareBlueMachinesPage() {
  return (
    <VoiceVendorCompareRoute content={COMPARE_BLUE_MACHINES} ogImage={OG_IMAGES.compareBlueMachines} />
  );
}
