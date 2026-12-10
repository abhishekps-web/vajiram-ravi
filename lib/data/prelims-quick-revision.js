// The Prelims Quick Revision page (app/upsc-study-materials/prelims-quick-revision/page.jsx, components/ui/download-grid.jsx), as on
// vajiramandravi.com/upsc-study-materials/prelims-quick-revision/ (read 8 Dec 2026): the booklets in its order, newest first;
// covers in public/assets/img/prelims-quick-revision/ (600x848, A4, cropped from the official covers).

const PDF = 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/';

export const PRELIMS_QR_PAGE = {
  title: 'Prelims Quick Revision: UPSC Yearly Current Affairs | Vajiram & Ravi IAS Institute',
  description: 'Prelims Quick Revision from Vajiram & Ravi: the last 15 to 18 months of current affairs for UPSC Prelims, in two volumes a year, free to download as PDF.',
  crumbs: [['/', 'Home'], ['/study-materials', 'Study materials'], ['/upsc-study-materials/prelims-quick-revision', 'Prelims Quick Revision']],
  heading: 'Prelims Quick Revision',
  intro: 'A yearly compilation of current affairs for Prelims: the last 15 to 18 months from newspapers, PIB, Yojana, Kurukshetra, government reports and the Budget, comprehensive yet concise. Two volumes a year, in November and mid-April.',
  action: 'View PDF',
};

// Each card opens its PDF in a new tab through Google's viewer: the CDN serves most of these files as binary/octet-stream, which browsers
// download instead of showing (user 2026-12-08, "use google viewer"). inline: the file is served as application/pdf, so it links straight to it
// (the browser's own viewer). big: not served as a PDF and over Google's limit (it fails from about 20MB), so it links straight to the
// file; the button still says View PDF (user 2026-12-10), though the browser downloads it.
export const PRELIMS_QR = [
  { title: '2026 Prelims Knockout Part II', cover: '2026-prelims-knockout-part-ii', pdf: 'Prelims_Knock_Out_2026_Part2_b9f4dff7cc.pdf', inline: true },
  { title: '2026 Prelims Knockout Part I', cover: '2026-prelims-knockout-part-i', pdf: 'Prelims_Knock_Out_Part_1_3f8f39f72f.pdf', inline: true },
  { title: '2025 Prelims Quick Revision Part-II', cover: '2025-prelims-quick-revision-part-ii', pdf: 'Prelims_QR_2025_Part_II_db3311bd44.pdf' },
  { title: '2025 Prelims Quick Revision Part-I', cover: '2025-prelims-quick-revision-part-i', pdf: 'Prelims_Quick_Revision_Part_I_6546c3443a.pdf' },
  { title: '2024 Prelims Quick Revision Part-III', cover: '2024-prelims-quick-revision-part-iii', pdf: 'Prelims_Quick_Revision_Part_3_431b274561.pdf' },
  { title: '2024 Prelims Quick Revision Part-II', cover: '2024-prelims-quick-revision-part-ii', pdf: 'PQR_Vol2_01030c5105.pdf' },
  { title: '2024 Prelims Quick Revision Part-I', cover: '2024-prelims-quick-revision-part-i', pdf: 'Prelims_COVER_Page_01_6aeffb406a_merged_743d912dcc.pdf', big: true },
  { title: '2023 Prelims Quick Revision Part-III', cover: '2023-prelims-quick-revision-part-iii', pdf: 'Prelims_QR_Part_3_3ca5019d01.pdf' },
  { title: '2023 Prelims Quick Revision Part-II', cover: '2023-prelims-quick-revision-part-ii', pdf: 'Prelims_QR_Part_2_1_bff13eea5c.pdf' },
  { title: '2023 Prelims Quick Revision Part-I', cover: '2023-prelims-quick-revision-part-i', pdf: 'Prelims_QR_Part_1_updated_compressed_5ec9af6954.pdf' },
  { title: '2022 Prelims Quick Revision Part-I', cover: '2022-prelims-quick-revision-part-i', pdf: 'upsc_prelims_2022_current_affairs_quick_revision_part_1_vajiram_3cd1c23a9b.pdf' },
  { title: '2022 Prelims Quick Revision Part-II', cover: '2022-prelims-quick-revision-part-ii', pdf: 'upsc_prelims_2022_current_affairs_quick_revision_part_2_vajiram_d0e940ef8d.pdf' },
].map(m => ({ ...m, cover: `/assets/img/prelims-quick-revision/${m.cover}.webp`, pdf: PDF + m.pdf }));
