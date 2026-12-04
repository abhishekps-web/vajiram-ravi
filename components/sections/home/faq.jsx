import FaqSection from '@/components/ui/faq';
import { FAQS } from '@/lib/data/faq';

export default function Faq() {
  return <FaqSection items={FAQS} more />;
}
