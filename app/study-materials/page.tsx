import type { Metadata } from "next";
import CurrentAffairsPage from "@/components/current-affairs/CurrentAffairsPage";
import Footer from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Current Affairs 2026 Study Material | Vajiram & Ravi IAS Institute",
  description:
    "Free UPSC study material from Vajiram & Ravi: The Recitals, infographics, one-pagers, Quest notes, Yojana and Kurukshetra summaries, Prelims quick revision, GS Mains probables, the Economic Survey and previous year papers.",
};

/**
 * The Current affairs page: free UPSC study material (first built as the Free Resources page in Solomon's repo, /free-resources
 * there, 7 Dec 2026), added here at its own address, /study-materials (user 2026-12-08, "rename the link to study materials"; was /current-affairs, which redirects). Built from this site's own header, page head, FAQ and footer; the root
 * layout adds the WhatsApp button.
 */
export default function CurrentAffairsRoute() {
  return (
    <>
      <CurrentAffairsPage />
      <Footer />
    </>
  );
}
