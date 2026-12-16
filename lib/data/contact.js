// Contact us: the centre's address, hours, phone, email, map links and photo (ContactUs.jsx).

export const QUERY = 'Vajiram+%26+Ravi,+1-B%2F7+Pusa+Road,+Old+Rajinder+Nagar,+New+Delhi+110060';

export const CENTRE = {
  name: 'Vajiram & Ravi, New Delhi',
  address: '1-B/7, Pusa Road, Old Rajinder Nagar, New Delhi 110060',
  near: ['Next to Gate 5 of Karol Bagh Metro Station,', 'near pillar 103'],
  hours: 'Mon – Sat, 9 am – 7 pm',
  phone: { label: '080-6220-6330', href: 'tel:+918062206330' },
  // the official site's address (user 2026-12-10, after the content check against vajiramandravi.com: its pages give
  // contact@vajiramandravi.com; this was admissions@, which the official site never shows)
  email: 'contact@vajiramandravi.com',
  maps: `https://www.google.com/maps/search/?api=1&query=${QUERY}`,
  embed: `https://www.google.com/maps?q=${QUERY}&z=16&output=embed`,
};

export const PHOTO = { src: '/assets/img/photos/campus-building.webp', w: 800, h: 400 };

export const WHATSAPP = 'https://wa.me/918062206330?text=Hello%2C%20I%20would%20like%20to%20know%20about%20UPSC%20programmes%20at%20Vajiram%20%26%20Ravi';
// the same chat, opened with the page's own subject (the course pages' phone bar names the course)
export const whatsappAbout = (topic) => `${WHATSAPP.split('?')[0]}?text=${encodeURIComponent(`Hello, I would like to know about the ${topic} at Vajiram & Ravi`)}`;

export const CONTACT_PAGE = {
  title: 'Contact us | Vajiram & Ravi IAS Institute',
  description: 'Call, WhatsApp, email or visit Vajiram & Ravi at 1-B/7 Pusa Road, Old Rajinder Nagar, New Delhi, or book a free call with a counsellor.',
  // the h1 as a short sentence in the site's title voice (user 2026-12-11, relaying Hrishikesh: "make the title 'Contact us' something like
  // followed before with 4,5 words"); the breadcrumb above it names the page, and the browser tab keeps "Contact us"
  talkTitle: 'We’re here to help',
  talkIntro: 'Our team answers questions on programmes, batches, fees and admissions, Monday to Saturday, 9 am to 7 pm.',
  details: { address: 'Visit us', hours: 'Opening hours', phone: 'Call us', email: 'Email us', maps: 'Get directions' },
  forms: { label: 'What do you need?', tabs: [{ id: 'counsel', label: 'For IAS counselling' }, { id: 'support', label: 'For general enquiries' }] },
  reach: {
    // the page's lead line, the wireframe's sentence with a colon now that the numbers follow as labelled rows (user 2026-12-11, "there
    // was already a text … i think we needed that"); the colon is ours: reported to the senior
    lead: 'For any further questions please reach us at:',
    // the official site's number and email (user 2026-12-11, "the same given on the site"): its contact page gives one New Delhi
    // number, 080-6220-6330, and its pages the email contact@vajiramandravi.com; were the wireframe's (011) 41007400 / 7500 and online@
    phones: [CENTRE.phone],
    email: CENTRE.email,
  },
  institute: { label: 'Delhi Institute', lines: ['1-B/7, Pusa Road, Old Rajinder Nagar,', 'New Delhi - 110060'], map: 'Map: Vajiram & Ravi, 1-B/7 Pusa Road, Old Rajinder Nagar, New Delhi', directions: 'Get directions' },
  boxes: {
    phone: { title: 'Call us', cta: 'Call now' },
    address: { title: 'Visit us', cta: 'Get directions' },
    email: { title: 'Email us', cta: 'Send an email' },
  },
};
