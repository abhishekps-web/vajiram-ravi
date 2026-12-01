import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import '@/app/tailwind-sections.css';
import PageHero from '@/components/ui/page-hero';
import ContactPage from '@/components/sections/contact-page';
import ContactUs from '@/components/sections/home/contact-us';
import { CONTACT_PAGE as P, CENTRE } from '@/lib/data/contact';

export const metadata = { title: P.title, description: P.description };

const LD = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'Vajiram & Ravi IAS Institute',
  telephone: CENTRE.phone.href.replace('tel:', ''),
  email: CENTRE.email,
  address: { '@type': 'PostalAddress', streetAddress: '1-B/7, Pusa Road, Old Rajinder Nagar', addressLocality: 'New Delhi', postalCode: '110060', addressCountry: 'IN' },
  openingHours: 'Mo-Sa 09:00-19:00',
};

export default function Page() {
  return (
    <>
      <NavigationBar />
      <main id="top" className="course-page">
        <PageHero id="contactHero" crumbs={P.crumbs} title={P.heading}>{P.intro}</PageHero>
        <ContactPage />
        <ContactUs title={P.visit.title} intro={P.visit.intro} last />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD).replace(/</g, '\\u003c') }} />
    </>
  );
}
