// The UPSC previous year question papers page (app/upsc-previous-year-papers, user 2026-12-08, "we need to create a new page for
// previous year question paper"), from the official page vajiramandravi.com/upsc-previous-year-papers/ (its page data, read
// 8 Dec 2026, updated there 4 Dec 2026): every paper and its PDF on V&R's own storage, the copy verbatim. The official list has no
// The section headings are shortened from the official page's so each fits two lines on a phone (user 2026-12-11, "lets simplify all
// the heading so it fits in 2 line"; were "Last 10 Years UPSC Prelims Question Papers PDF", "UPSC Mains Previous Year Question Paper",
// "UPSC Previous Year Questions Papers - Essay", "UPSC Mains {subject} Question Paper", "UPSC Previous Year Question Paper" and "Benefits
// of Solving UPSC Previous Year Question Paper"; the two longest subjects by their short names, `subjectShort`).
// optional papers for 2016 to 2018, and its 2013 Geography row names both papers "Question Paper I" (kept: [label, url]).
export const PYQ_PAGE = {
  title: "UPSC Previous Year Question Paper, Prelims & Mains PYQ's PDF",
  description: "Download UPSC Previous Year Paper PDF for Prelims & Mains Exam. Also check Last 10 Years UPSC CSE Question Paper for Prelims, Subject wise UPSC Mains PYQ's here",
  crumbs: [['/', 'Home'], ['/study-materials', 'Study materials'], ['/upsc-previous-year-papers', 'Previous year papers']],
  // the official h1 in two lines (user 2026-12-08): the heading, then the rest as its subheading, both inside the h1
  heading: 'UPSC Previous Year Question Paper',
  subheading: "Prelims & Mains PYQ's PDF",
  // no author and date line in the hero (user 2026-12-08, "remove this"; the official page's was 'Vajiram Content Team', 12-09-2026)
  // the sticky bar and the tables (ours)
  yearLabel: 'Year',
  // the Paper dropdown (user 2026-12-11, in place of the side index): all papers, a paper type, or an optional subject
  // the introduction's Read more on phones
  more: 'Read more',
  less: 'Show less',
  paperLabel: 'Paper',
  allPapers: 'All papers',
  optLabel: '{subject} (optional)',
  // the filter bar (user 2026-12-08, "remove the year tab and use a search and a year dropdown"; our wording, the magazine archive's)
  search: 'Search papers',
  allYears: 'All years',
  none: 'No papers match that search and year.',
  clear: 'Clear filters',
  papers: 'Question papers',
  open: 'PDF, opens in a new tab',
  // the folder card's caps line and its question papers' title (the answer sheets page's 'UPSC CSE 2025 Mains')
  stage: 'UPSC CSE {year} {stage}',
  stages: { prelims: 'Prelims', mains: 'Mains' },
  // printed on each card's test booklet cover, after a UPSC test booklet's (user 2026-12-10): the warning line over its head (the booklet's,
  // shortened to fit the card's width), the series letter in its box, the heading over the instructions
  sheet: { warn: 'Do not open until you are told to do so', series: 'A', instr: 'Instructions' },
};

// The four paper sets, in the official order, each under its official heading. A set is [year, papers], a paper [label, PDF url,
// size in bytes] (sizes read from each file on V&R's storage, 8 Dec 2026);
// the essay papers are one per year (the official list's labels kept); the optional papers [year, [[subject, papers]]].
export const PYQ_SETS = [
  { id: 'prelims', tab: 'Prelims', title: "UPSC Prelims Papers", years: [
    ["2026", [["GS Paper","https://sgp1.digitaloceanspaces.com/vajiramias/UPSC_Prelims_Question_Paper_2026_GS_1_Set_A_English_480b39bd20.pdf",11879449],["CSAT","https://sgp1.digitaloceanspaces.com/vajiramias/UPSC_Prelims_Question_Paper_2026_CSAT_SET_A_English_8d3089e49b.pdf",6811922]]],
    ["2025", [["GS Paper","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Prelims_2025_Set_A_7cdeed24ac_e26f0c3937.pdf",6106875],["CSAT","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kaagaz_20250525_163944873812_1_95b2acc5fe.pdf",6161880]]],
    ["2024", [["GS Paper","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_prelims_question_paper_2024_set_a_d2abf9b7e1_e62c39421e.pdf",6596367],["CSAT","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_2024_CSAT_Set_A_539e2e0fca_ace5cfd2c7.pdf",31301895]]],
    ["2023", [["GS Paper","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Prelims_General_Studies_Paper_1_2023_6da55b7359.pdf",6947922],["CSAT","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_CSAT_Question_Paper_2023_9898e771f3.pdf",30244625]]],
    ["2022", [["GS Paper","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Prelims_GS_Paper_1_2022_d7741690c1.pdf",9674939],["CSAT","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/CSAT_Question_Paper_2022_02ae2eaa67.pdf",9245828]]],
    ["2021", [["GS Paper","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Prelims_GS_Paper_1_2021_20b0361c52.pdf",31328390],["CSAT","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/CSAT_Question_Paper_2021_ebd7bc9043.pdf",34664394]]],
    ["2020", [["GS Paper","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Prelims_GS_Paper_1_2020_20bab6dc5c.pdf",13418061],["CSAT","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/CSAT_Question_Paper_2020_92b5218f57.pdf",13439266]]],
    ["2019", [["GS Paper","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Prelims_GS_Paper_1_2019_2dadbae721.pdf",1198474],["CSAT","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_CSAT_Question_Paper_2019_c5dc2724b2.pdf",1571251]]],
    ["2018", [["GS Paper","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Prelims_GS_Paper_1_2018_da9cb41056.pdf",6803784],["CSAT","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_CSAT_Question_Paper_2018_6b46e9c266.pdf",7236448]]],
    ["2017", [["GS Paper","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Prelims_GS_Paper_1_2017_c402669e91.pdf",7601882],["CSAT","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_CSAT_Question_Paper_2017_661d98fd64.pdf",9010221]]],
    ["2016", [["GS Paper","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Prelims_GS_Paper_1_2016_efbf12c724.pdf",3786753],["CSAT","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_CSAT_Question_Paper_2016_60302c309e.pdf",3730879]]],
    ["2015", [["GS Paper","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Prelims_GS_Paper_1_2015_c32006c6bc.pdf",1038833],["CSAT","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_CSAT_Question_Paper_2015_60e2a78520.pdf",1467483]]],
    ["2014", [["GS Paper","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Prelims_GS_Paper_1_2014_6b37afc722.pdf",986115],["CSAT","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_CSAT_Question_Paper_2014_f0fa096ae4.pdf",1384177]]],
  ] },
  { id: 'mains', tab: 'Mains GS', title: "UPSC Mains GS Papers", years: [
    ["2026", [["UPSC Mains GS Paper 1","https://vajiramias.sgp1.digitaloceanspaces.com/UPSC_mains_gs1_question_paper_2026_1_bd11973cc6.pdf",4335781],["UPSC Mains GS Paper 2","https://vajiramias.sgp1.digitaloceanspaces.com/upsc_mains_gs_2_question_paper_2026_1_efa652846f.pdf",3125994],["UPSC Mains GS Paper 3","https://vajiramias.sgp1.digitaloceanspaces.com/upsc_mains_gs_3_question_paper_2026_out_c2dcda51a7.pdf",1766902],["UPSC Mains GS Paper 4","https://vajiramias.sgp1.digitaloceanspaces.com/upsc_mains_gs_4_question_paper_2026_out_a9cc9ed058.pdf",2908636]]],
    ["2025", [["UPSC Mains GS Paper 1","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_mains_gs_1_question_paper_2025_935c238402.pdf",878357],["UPSC Mains GS Paper 2","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_mains_gs_2_question_paper_2025_e03530e0c7.pdf",1154467],["UPSC Mains GS Paper 3","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_gs_3_paper_2025_a6a623ba94.pdf",780010],["UPSC Mains GS Paper 4","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_gs_4_paper_2025_b8eeec0710.pdf",5970758]]],
    ["2024", [["UPSC Mains GS Paper 1","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/general_studies_paper_i_2024_1_1cb4a06b1e.pdf",1068162],["UPSC Mains GS Paper 2","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/general_studies_paper_ii_2024_1_5a48463997.pdf",2260280],["UPSC Mains GS Paper 3","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/general_studies_paper_iii_2024_1_cc72c61ddb.pdf",3564983],["UPSC Mains GS Paper 4","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/general_studies_paper_iv_2024_1_841b0a6c57.pdf",11004396]]],
    ["2023", [["UPSC Mains GS Paper 1","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_mains_2023_question_paper_gs_1_e9db61c7c3.pdf",1721448],["UPSC Mains GS Paper 2","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_mains_gs_2_question_paper_2023_4a85a62bfe.pdf",3316106],["UPSC Mains GS Paper 3","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_mains_question_paper_2023_gs_paper3_41e3f5f75d.pdf",2141180],["UPSC Mains GS Paper 4","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_mains_gs_4_question_paper_2023_e9bd601cd0.pdf",11179860]]],
    ["2022", [["UPSC Mains GS Paper 1","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Mains_GS_Paper_1_2022_72f7635fe6.pdf",2993370],["UPSC Mains GS Paper 2","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Mains_GS_Paper_2_2022_cc58aabed4.pdf",4220346],["UPSC Mains GS Paper 3","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Mains_GS_Paper_3_2022_2287875398.pdf",4239734],["UPSC Mains GS Paper 4","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Mains_GS_Paper_4_2022_4e5554e32c.pdf",7736816]]],
    ["2021", [["UPSC Mains GS Paper 1","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Mains_GS_Paper_1_2021_b54c78a4b8.pdf",2595664],["UPSC Mains GS Paper 2","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Mains_GS_Paper_2_2022_cc58aabed4.pdf",4220346],["UPSC Mains GS Paper 3","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Mains_GS_Paper_3_2021_67578f30ea.pdf",3446532],["UPSC Mains GS Paper 4","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Mains_GS_Paper_4_2021_4c4c23b921.pdf",5732941]]],
    ["2020", [["UPSC Mains GS Paper 1","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Mains_GS_Paper_1_2020_7289debadf.pdf",399430],["UPSC Mains GS Paper 2","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Mains_GS_Paper_2_2020_dd18fc66f1.pdf",491966],["UPSC Mains GS Paper 3","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Mains_GS_Paper_3_2020_2f50095e89.pdf",309802],["UPSC Mains GS Paper 4","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Mains_GS_Paper_4_2020_aa865aaac0.pdf",1210634]]],
    ["2019", [["UPSC Mains GS Paper 1","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Mains_GS_Paper_1_2019_13e77a5efd.pdf",1726519],["UPSC Mains GS Paper 2","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Mains_GS_Paper_2_2019_a6595e3d90.pdf",2334325],["UPSC Mains GS Paper 3","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Mains_GS_Paper_3_2019_fdc0c3f755.pdf",1598498],["UPSC Mains GS Paper 4","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Mains_GS_Paper_4_2019_6659cf246a.pdf",4326018]]],
    ["2018", [["UPSC Mains GS Paper 1","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_2018_GS_1_Mains_Paper_0c365ae64a.pdf",312337],["UPSC Mains GS Paper 2","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_2018_GS_2_Mains_Paper_e1988d5e43.pdf",322762],["UPSC Mains GS Paper 3","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_2018_GS_2_Mains_Paper_e1988d5e43.pdf",322762],["UPSC Mains GS Paper 4","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_2018_GS_4_Mains_Paper_bb16237680.pdf",955705]]],
    ["2017", [["UPSC Mains GS Paper 1","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_2017_GS_1_Mains_Paper_d6ea4366a6.pdf",2766337],["UPSC Mains GS Paper 2","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_2017_GS_2_Mains_Paper_a826c29ab3.pdf",3240920],["UPSC Mains GS Paper 3","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_2017_GS_3_Mains_Paper_f0848e1d44.pdf",3116018],["UPSC Mains GS Paper 4","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_2017_GS_4_Mains_Paper_49262f8baa.pdf",5166459]]],
    ["2016", [["UPSC Mains GS Paper 1","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_2016_GS_1_Mains_Paper_ad91ce92c1.pdf",2873281],["UPSC Mains GS Paper 2","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_2016_GS_2_Mains_Paper_a2f3fb4238.pdf",4256157],["UPSC Mains GS Paper 3","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_2016_GS_3_Mains_Paper_b877792a0a.pdf",3300576],["UPSC Mains GS Paper 4","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_2016_GS_4_Mains_Paper_26794c4a7a.pdf",8943341]]],
    ["2015", [["UPSC Mains GS Paper 1","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_2015_GS_1_Mains_Paper_a67756ae43.pdf",226360],["UPSC Mains GS Paper 2","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_2015_GS_2_Mains_Paper_029279cfec.pdf",240266],["UPSC Mains GS Paper 3","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_2015_GS_3_Mains_Paper_598606f5a4.pdf",331919],["UPSC Mains GS Paper 4","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_2015_GS_4_Mains_Paper_34588f2d01.pdf",544246]]],
    ["2014", [["UPSC Mains GS Paper 1","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_2014_GS_1_Mains_Paper_ab153264f9.pdf",202076],["UPSC Mains GS Paper 2","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_2014_GS_2_Mains_Paper_4e513c6d1a.pdf",216394],["UPSC Mains GS Paper 3","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_2014_GS_3_Mains_Paper_69086bc0ae.pdf",186384],["UPSC Mains GS Paper 4","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_2014_GS_4_Mains_Paper_13952593df.pdf",304632]]],
  ] },
  { id: 'essay', tab: 'Essay', title: "UPSC Essay Papers", years: [
    ["2026", [["UPSC Essay Paper 2026", "https://vajiramias.sgp1.digitaloceanspaces.com/upsc_mains_essay_question_paper_2026_1_b5c1e1edb4.pdf",159928]]],
    ["2025", [["UPSC Essay Paper 2025", "https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_mains_2025_Essay_Question_Paper_db9ecd4d40.pdf",109520]]],
    ["2024", [["UPSC Essay Paper 2024", "https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Essay_b268572b87.pdf",1011955]]],
    ["2023", [["UPSC Essay Paper 2023", "https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_23_ESSAY_180923_1a651f2f76.pdf",1846851]]],
    ["2022", [["UPSC Essay Paper 2022", "https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Essay_Question_Paper_2022_157976b60f.pdf",665911]]],
    ["2021", [["UPSC Essay Paper 2021", "https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Essay_Paper_2021_57078e238c.pdf",1215735]]],
    ["2020", [["UPSC Essay Paper 2020", "https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Essay_Question_Paper_2020_baf6e68ad2.pdf",121755]]],
    ["2019", [["UPSC Essay Paper 2019", "https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Essay_Question_Paper_2019_30aab98d68.pdf",482446]]],
    ["2018", [["UPSC Essay Paper 2018", "https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Essay_Question_Paper_2018_c0b3a52914.pdf",104189]]],
    ["2017", [["UPSC Essay Paper 2017", "https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Essay_Question_Paper_2017_74b159cf4e.pdf",1116832]]],
    ["2016", [["UPSC Essay Paper 2016", "https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Essay_Question_Paper_2016_33da55791a.pdf",1317972]]],
    ["2015", [["UPSC Essay Paper 2015", "https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Essay_Question_Paper_2015_80f0f57333.pdf",93917]]],
    ["2014", [["UPSC Essay Paper 2014", "https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Essay_Question_Paper_2014_ebd75eeb43.pdf",42145]]],
    ["2013", [["UPSC Essay Paper 2013", "https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Essay_Question_Paper_2013_435d19bff1.pdf",758302]]],
    ["2012", [["UPSC Essay Paper 2012", "https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Essay_Question_Paper_2012_b09c7640c7.pdf",68927]]],
    ["2011", [["UPSC Essay Paper 2011", "https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Essay_Question_Paper_2011_a1bd8c526e.pdf",44470]]],
    ["2010", [["UPSC Essay Paper 2010", "https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Essay_Question_Paper_2010_f495f9bf86.pdf",48440]]],
    ["2009", [["UPSC Essay Paper 2009", "https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/UPSC_Essay_Question_Paper_2009_1825be99ec.pdf",2043340]]],
  ] },
  { id: 'optional', tab: 'Optional subjects', title: "UPSC Mains Optional Subjects Question Papers", subjectTitle: '{subject} Optional Papers', subjectShort: { 'Political Science and International Relations': 'PSIR', 'Commerce and Accountancy': 'Commerce' }, subject: 'Subject', subjects: [
    ["2026", [
      ["Anthropology", [["Question Paper I","https://vajiramias.sgp1.digitaloceanspaces.com/UPSC_Anthropology_Optional_Paper_2026_146f3d5038.pdf",799038],["Question Paper II","https://vajiramias.sgp1.digitaloceanspaces.com/upsc_mains_anthropology_optional_paper_2_2026_618907dc56.pdf",525228]]],
      ["Commerce and Accountancy", [["Question Paper I","https://sgp1.digitaloceanspaces.com/vajiramias/UPSC_Commerce_and_Accountancy_Optional_Paper_1_2026_4641fc7b37.pdf",6170909],["Question Paper II","https://vajiramias.sgp1.digitaloceanspaces.com/UPSC_Commerce_and_Accountancy_Optional_Paper_2_2026_309bebf014.pdf",2039692]]],
      ["Geography", [["Question Paper I","https://vajiramias.sgp1.digitaloceanspaces.com/UPSC_Geography_Optional_Paper_2026_9da09a2769.pdf",1369263],["Question Paper II","https://sgp1.digitaloceanspaces.com/vajiramias/UPSC_Geography_Optional_Paper_2026_Paper_2_82af3d7868.pdf",7161451]]],
      ["History", [["Question Paper I","https://vajiramias.sgp1.digitaloceanspaces.com/UPSC_History_Optional_Paper_2026_da4534e8ff.pdf",716857],["Question Paper II","https://vajiramias.sgp1.digitaloceanspaces.com/upsc_mains_history_optional_paper_2_2026_689f1ed9b0.pdf",857237]]],
      ["PSIR", [["Question Paper I","https://vajiramias.sgp1.digitaloceanspaces.com/UPSC_PSIR_Optional_Paper_2026_b64a1241d4.pdf",1223662],["Question Paper II","https://vajiramias.sgp1.digitaloceanspaces.com/UPSC_PSIR_Optional_Paper_2026_Paper_2_2712474891.pdf",1586520]]],
      ["Psychology", [["Question Paper I","https://vajiramias.sgp1.digitaloceanspaces.com/UPSC_Psychology_Optional_Paper_1_2026_bf9a4375ec.pdf",2290818],["Question Paper II","https://vajiramias.sgp1.digitaloceanspaces.com/upsc_mains_psychology_optional_paper_2_2026_e6632ebcc0.pdf",726810]]],
      ["Public Administration", [["Question Paper I","https://vajiramias.sgp1.digitaloceanspaces.com/UPSC_Public_Administration_Optional_Paper_2026_9b9bb44ee8.pdf",612593],["Question Paper II","https://vajiramias.sgp1.digitaloceanspaces.com/upsc_mains_public_administration_optional_paper_2_2026_7b939052ee.pdf",419857]]],
      ["Sociology", [["Question Paper I","https://vajiramias.sgp1.digitaloceanspaces.com/UPSC_Sociology_Optional_Paper_2026_4bd8999466.pdf",2127031],["Question Paper II","https://vajiramias.sgp1.digitaloceanspaces.com/UPSC_Sociology_Optional_Paper_2026_Paper_2_5d5f7670b4.pdf",1171271]]],
    ]],
    ["2025", [
      ["Anthropology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_anthropology_optional_paper_1_2025_a644aec0ef.pdf",307879],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_anthropology_optional_Paper_2_2025_a0abcf730e.pdf",1277443]]],
      ["Commerce", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_commerce_optional_paper_1_2025_63898d6779.pdf",2253614],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_commerce_optional_paper_2_2025_b47da8f749.pdf",877038]]],
      ["Geography", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_geography_optional_paper_1_2025_1_74407ec131.pdf",1150286],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_geography_optional_paper_2_2025_c1bd736b96.pdf",1513922]]],
      ["History", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_history_optional_paper_1_2025_1_67895abd0f.pdf",2122675],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_history_optional_paper_2_2025_2205e3843d.pdf",1889320]]],
      ["Political Science", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_psir_optional_paper_1_2025_116af36259.pdf",1574649],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_mains_psir_optional_paper_2_2025_1_743a34a4f5.pdf",1609684]]],
      ["Psychology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_psychology_optional_paper_1_2025_073c37aadd.pdf",1822469],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_psychology_optional_Paper_2_2025_5abd36b4af.pdf",1178940]]],
      ["Public Administration", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_public_administration_optional_paper_1_2025_68ad5c4f31.pdf",329621],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_public_administration_optional_paper_2_2025_7186f86c69.pdf",1387864]]],
      ["Sociology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_sociology_optional_paper_1_2025_625a1dd45a.pdf",945020],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_sociology_optional_paper_2_2025_ec15e14bc3.pdf",973380]]],
    ]],
    ["2024", [
      ["Anthropology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/CSE_Mains_2024_Anthropology_Paper_1_747ed3096a_721cc516e6.pdf",1877790],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Anthro_Paper_II_optional_2024_1_a198b507cc_a866a148a7.pdf",1499270]]],
      ["Commerce", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/commerce_paper_1_optional_2024_7c897661d1_d00ac810a7.pdf",12760689],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/commerce_optional_paper_2_2024_72d7d05dad_a8669d64d1.pdf",1332681]]],
      ["Geography", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Geography_0bc562b80a_e51cb31f34.pdf",1303530],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/geography_optional_paper_2_2024_1ab026bd65_1_076d9253d7.pdf",1417135]]],
      ["History", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/History_4ab038125b_7b213c3778.pdf",788364],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/History_Optional_Paper_II_2024_ff53562df0_a643b569ff.pdf",1336349]]],
      ["Political Science", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/5_6325565608062619828_f77255ccd7_87c8912f07.pdf",764318],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PSIR_Paper_2_optional_22024_7a0d7797e9_290a6a2839.pdf",1321811]]],
      ["Psychology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PSYCHOLOGY_MAINS_PAPER_1_2024_966e64e621_72e52f0415.pdf",430400],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_24_PSYCHOLOGY_PAPER_II_031024_657d136979_56edd97416.pdf",2006074]]],
      ["Public Administration", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Doc_Scanner_29_Sept_2024_12_10_a55e5c3a9e_2a3dcb9593.pdf",2892693],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_24_PUBLIC_ADMINISTRATION_PAPER_II_031024_378697d139_ede3a415a9.pdf",1949965]]],
      ["Sociology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Sociology_67a7b8055c_f1105ed320.pdf",618178],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Sociology_paper_2_optional_2024_62f734ae2b_5103cd9295.pdf",2079368]]],
    ]],
    ["2023", [
      ["Anthropology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_23_ANTHROPOLOGY_PAPER_I_2e0dde928a.pdf",3491316],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_23_ANTHROPOLOGY_PAPER_II_1da4434d03.pdf",1774836]]],
      ["Commerce", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_23_COMMERCE_ACCOUNTANCY_PAPER_I_5d00f20ec0.pdf",6088274],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_23_COMMERCE_ACCOUNTANCY_PAPER_II_4d7f99b2cd.pdf",3758564]]],
      ["Geography", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_23_GEOGRAPHY_PAPER_I_3606076359.pdf",2480815],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_23_GEOGRAPHY_PAPER_II_aad45d3407.pdf",2666667]]],
      ["History", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_23_HISTORY_PAPER_I_a195260c42.pdf",2416219],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_23_HISTORY_PAPER_II_17fd8f1b4b.pdf",4513972]]],
      ["Political Science", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_23_POL_SC_IR_PAPER_I_f7634218d6.pdf",1721837],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_23_POL_SC_IR_PAPER_II_3bf90323f1.pdf",3619733]]],
      ["Psychology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_23_PSYCHOLOGY_PAPER_I_d248ddd518.pdf",2035543],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_23_PSYCHOLOGY_PAPER_II_4884b401eb.pdf",1889730]]],
      ["Public Administration", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_23_PUBLIC_ADMINISTRATION_PAPER_I_7eac895b36.pdf",2614324],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_23_PUBLIC_ADMINISTRATION_PAPER_II_b2dc92835f.pdf",4738392]]],
      ["Sociology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_23_SOCIOLOGY_PAPER_I_e7656b997a.pdf",1936513],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_23_SOCIOLOGY_PAPER_II_b9e0b7000c.pdf",3874894]]],
    ]],
    ["2022", [
      [" Anthropology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_anthropology_question_paper_2022_612c04f14c.pdf",2417910],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_anthropology_question_paper_2022_paper_2_2d4faf0241.pdf",1680946]]],
      ["Commerce", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_commerce_and_accountancy_question_paper_2022_paper_1_bc92755ad2.pdf",11756223],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_commerce_and_accountancy_question_paper_2022_paper_2_0848d430ae.pdf",1960089]]],
      ["Geography", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_geography_question_paper_2022_paper_1_77aa69e5e7.pdf",2952553],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_geography_question_paper_2022_paper_2_0a9d636f07.pdf",5449532]]],
      ["History", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_22_HISTORY_PAPER_I_a97f34c548.pdf",2658212],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_22_HISTORY_PAPER_II_20988585ab.pdf",2740816]]],
      ["Political Science", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_22_POLITICAL_SCIENCE_AND_INTERNATIONAL_RELATIONS_PAPER_I_280922_b68bca8a06.pdf",1883099],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_22_POLITICAL_SCIENCE_AND_INTERNATIONAL_RELATIONS_PAPER_II_280922_5532d4a27a.pdf",2745157]]],
      ["Psychology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_22_PSYCHOLOGY_PAPER_I_280922_35e967df6b.pdf",1987975],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_22_PSYCHOLOGY_PAPER_II_280922_793634aea0.pdf",4254099]]],
      ["Public Administration", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_22_PUBLIC_ADMINISTRATION_PAPER_I_280922_cd1b6bdd49.pdf",5508533],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_22_PUBLIC_ADMINISTRATION_PAPER_II_280922_51be3d9aea.pdf",2852702]]],
      ["Sociology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_22_SOCIOLOGY_PAPER_I_280922_896bf74fa1.pdf",2430597],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_22_SOCIOLOGY_PAPER_II_280922_b460ea24fb.pdf",3919237]]],
    ]],
    ["2021", [
      [" Anthropology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_anthropology_2021_question_paper_1_d5fbaa4d58.pdf",2553126],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_anthropology_2021_question_paper_2_8e0d936f9d.pdf",1580349]]],
      ["Commerce", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_commerce_2021_question_paper_1_ded3bed21a.pdf",4927025],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/upsc_commerce_2021_question_paper_2_e3378704a3.pdf",2842913]]],
      ["Geography", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Geography_Paper_I_30613dd44b.pdf",2444719],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Geography_Paper_II_6556f4c2db.pdf",1997478]]],
      ["History", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/History_Paper_I_70e010b5ed.pdf",2363318],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/History_Paper_II_6dd8eb2f07.pdf",3967724]]],
      ["Political Science", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Political_Science_and_International_Relations_Paper_I_0b8505e208.pdf",1817660],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Political_Science_and_International_Relations_Paper_II_5e40a53a12.pdf",2549125]]],
      ["Psychology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Psychology_Paper_I_c0099ef5e5.pdf",1881118],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Psychology_Paper_II_f203652fef.pdf",1736458]]],
      ["Public Administration", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Public_Administration_Paper_I_d3557c1545.pdf",2544486],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Public_Administration_Paper_II_a5c0d25fa5.pdf",2942137]]],
      ["Sociology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Sociology_Paper_I_bd93ae69d6.pdf",3135627],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Sociology_Paper_II_935fee1d50.pdf",2444557]]],
    ]],
    ["2020", [
      ["Anthropology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/ANTHROPOLOGY_I_2020_bb36047bc9.pdf",436456],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/ANTHROPLOGY_II_2020_9596018119.pdf",370870]]],
      ["Commerce", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/COMM_ACC_I_2020_57326e0186.pdf",841406],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/COMM_ACC_II_2020_6dde273a90.pdf",505884]]],
      ["Geography", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/GEOGRAPHY_I_2020_e68a7256d4.pdf",307719],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/GEOGRAPHY_II_2020_10ae4523d5.pdf",734770]]],
      ["History", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/HISTORY_I_2020_fa9076eff5.pdf",708617],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/HISTORY_II_2020_0744531490.pdf",704288]]],
      ["Political Science", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/POL_SC_I_2020_8c05c2f580.pdf",406323],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/POL_SC_II_2020_77757c9a9c.pdf",344628]]],
      ["Psychology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PSYCHOLOGY_I_2020_d09e9cebc0.pdf",309942],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PSYCHOLOGY_II_2020_8ac26accc1.pdf",414464]]],
      ["Public Admin", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PUBLIC_ADMIN_I_2020_e9fb3bf4b9.pdf",454178],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PUBLIC_ADMIN_II_2020_8833fcfec7.pdf",489343]]],
      ["Sociology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/SOCIOLOGY_I_0_2020_28c07e7f21.pdf",480267],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/SOCIOLOGY_II_0_2020_21eceeaf50.pdf",296192]]],
    ]],
    ["2019", [
      ["Anthropology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_19_Anthropology_I_773ffe01b6.pdf",2102447],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_19_Anthropology_II_23692f4b37.pdf",1976437]]],
      ["Commerce", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_19_Commerca_Accnt_I_9b17928333.pdf",3974469],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_19_Commerca_Accnt_II_87741c43fb.pdf",2243394]]],
      ["Geography", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_19_Geography_I_1168c65b8a.pdf",1390155],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_19_Geography_II_76b1a3f843.pdf",3403254]]],
      ["History", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_19_History_I_98a33bbea2.pdf",3410706],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_19_History_II_918fbba44f.pdf",2378194]]],
      ["Political Science", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_19_Pol_Sc_IR_I_760d15d57a.pdf",2029232],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_19_Pol_Sc_IR_II_031aae9a7c.pdf",1221869]]],
      ["Psychology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_19_Psychology_I_685dc043de.pdf",1403914],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_19_Psychology_II_bd4921cfff.pdf",1869742]]],
      ["Public Admin", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_19_Publ_Admn_I_389ecca75e.pdf",2333598],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_19_Publ_Admn_II_454579f590.pdf",2313908]]],
      ["Sociology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_19_Sociology_I_de1b698404.pdf",2241667],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/QP_CSM_19_Sociology_II_28919ab976.pdf",1397022]]],
    ]],
    ["2015", [
      ["Anthropology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/ANTHROPLOGY_I_c1d7e8f569.pdf",1678585],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/ANTHROPLOGY_II_ca435a54bc.pdf",1587716]]],
      ["Commerce", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/COMM_AC_I_4eddc8e657.pdf",729790],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/COMM_AC_II_7e72745bb2.pdf",295187]]],
      ["Geography", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/GEOGRAPHY_1_07a8c676bc.pdf",293091],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/GEOGRAPHY_11_50ef3ae35b.pdf",286518]]],
      ["History", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/HISTORY_1_17d9eae540.pdf",410430],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/HISTORY_II_8b8b7ae67a.pdf",344361]]],
      ["Political Science", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/POL_SCIENCE_I_f31de001c4.pdf",191561],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/POL_SCIENCE_II_a5ad2341bf.pdf",425485]]],
      ["Psychology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PSYCHOLOGY_I_ad1da16668.pdf",307475],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PSYCHOLOGY_II_dc1df2564b.pdf",343769]]],
      ["Public Admin", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PUBLIC_ADMINISTRATION_I_ec9a1826d3.pdf",395127],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PUBLIC_ADMINISTRATION_II_63a0d940a3.pdf",301296]]],
      ["Sociology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/SOCIOLOGY_I_1eca7a7c23.pdf",308276],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/SOCIOLOGY_II_21b6b282e9.pdf",216487]]],
    ]],
    ["2014", [
      ["Anthropology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/ANTHROPOLOGY_I_96b565ad58.pdf",118182],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/ANTHROPOLOGY_II_b93dda0ce4.pdf",97707]]],
      ["Commerce", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/COMMERCE_and_ACCOUNTANCY_I_581f1b7d10.pdf",353412],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/COMMERCE_and_ACCOUNTANCY_II_3e89b20e69.pdf",164355]]],
      ["Geography", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/GEOGRAPHY_I_d3c93d0836.pdf",140475],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/GEOGRAPHY_II_ef1cf8390d.pdf",152097]]],
      ["History", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/HISTORY_I_57d939d3a6.pdf",150346],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/HISTORY_II_f41e70a164.pdf",196671]]],
      ["Political Science", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/POLTICAL_SCIENCE_and_INT_REL_I_770608517d.pdf",121641],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/POLTICAL_SCIENCE_and_INT_REL_II_3bfafe66b9.pdf",157242]]],
      ["Psychology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PSYCHOLOGY_I_93288babc4.pdf",128771],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PSYCHOLOGY_II_ee8febcb37.pdf",146897]]],
      ["Public Admin", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PUBLIC_ADMIN_I_93a828eb20.pdf",178807],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PUBLIC_ADMIN_II_eb8300ba4d.pdf",206497]]],
      ["Sociology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/SOCIOLOGY_I_77495fdaa7.pdf",123557],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/SOCIOLOGY_II_0ef32466f0.pdf",123145]]],
    ]],
    ["2013", [
      ["Anthropology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Anthropology_I_65ed688bc5.pdf",1547984],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Anthropology_II_c0b14115f9.pdf",1541845]]],
      ["Commerce", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Comm_and_Acc_I_f1db9d1663.pdf",3949006],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Comm_and_Acc_II_41126490bd.pdf",2255189]]],
      ["Geography", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Geography_I_9f6a7b92f1.pdf",1602624],["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Geography_II_9e6fabeb2a.pdf",1555486]]],
      ["History", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/History_I_272fc04ccf.pdf",2208838],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/History_II_8e2ee173da.pdf",2065322]]],
      ["Political Science", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Pol_Sc_and_IR_I_744cee8929.pdf",1630127],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Pol_Sc_and_IR_II_e0084369d3.pdf",1631744]]],
      ["Psychology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Psychology_I_cd1151a097.pdf",1602685],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Psychology_II_29e0f3b7da.pdf",1851829]]],
      ["Public Admin", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Public_Ad_I_de70568d1f.pdf",3022743],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Public_Ad_II_09425cde01.pdf",2012531]]],
      ["Sociology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Sociology_I_3428d0d37e.pdf",1981116],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Sociology_II_a483ce36b9.pdf",1292290]]],
    ]],
    ["2012", [
      ["Anthropology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/ANTHROPOLOGY_1_a0c7949dd8.pdf",88258],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/ANTHROPOLOGY_2_c10e09726f.pdf",85297]]],
      ["Commerce", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/COMMERCE_AND_ACCOUNTANCY_1_8782351d73.pdf",181368],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/COMMERCE_AND_ACCOUNTANCY_2_c7fc513b09.pdf",100633]]],
      ["Geography", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/GEOGRAPHY_1_0b36640276.pdf",81615],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/GEOGRAPHY_2_cf20efd162.pdf",95692]]],
      ["History", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/HISTORY_1_b9df2eee2a.pdf",88782],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/HISTORY_2_50f20008e3.pdf",128978]]],
      ["Political Science", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PSIR_1_39af17a1b4.pdf",83379],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PSIR_2_383c24be84.pdf",134472]]],
      ["Psychology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PSYCHOLOGY_1_04544afc83.pdf",117089],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PSYCHOLOGY_2_0942003d9b.pdf",114042]]],
      ["Public Admin", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PUBLIC_ADMINISTRATION_1_b41a951c7e.pdf",140638],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PUBLIC_ADMINISTRATION_2_2ab43ffa1a.pdf",102199]]],
      ["Sociology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PSYCHOLOGY_1_04544afc83.pdf",117089],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/SOCIOLOGY_2_9394bed327.pdf",91122]]],
    ]],
    ["2011", [
      ["Anthropology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/ANTHROPOLOGY_I_74dbc6bc89.pdf",77231],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/ANTHROPOLOGY_II_08cdd53907.pdf",92938]]],
      ["Commerce", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/COMMERCE_I_a9eabf9221.pdf",322825],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/COMMERCE_II_53c66f1497.pdf",119930]]],
      ["Geography", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/GEOGRAPHY_I_3e6abab43b.pdf",104112],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/GEOGRAPHY_II_c8dc9eab1b.pdf",142842]]],
      ["History", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/HISTORY_I_e26b46a5f5.pdf",116241],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/HISTORY_II_5b182d2e76.pdf",121574]]],
      ["Political Science", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/POL_SCI_I_a0d7433130.pdf",91820],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/POL_SCI_II_97a162cc13.pdf",105030]]],
      ["Psychology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PSYCHOLOGY_I_5a9662376c.pdf",122672],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PSYCHOLOGY_II_8540686abf.pdf",99966]]],
      ["Public Admin", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PUBLIC_ADMN_I_7b81b54bd3.pdf",139213],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PUBLIC_ADMN_II_5ad1d4eeb7.pdf",136192]]],
      ["Sociology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/SOCIOLOGY_I_39757188c6.pdf",126785],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/SOCIOLOGY_II_5a5e47f5b6.pdf",114152]]],
    ]],
    ["2010", [
      ["Anthropology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/ANTHROPOLOGY_I_d236baa279.pdf",106459],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/ANTHROPOLOGY_II_5cac7cabc9.pdf",101267]]],
      ["Commerce", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/COMMERCE_and_ACC_I_4522288c1c.pdf",336007],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/COMMERCE_and_ACC_II_b0e375dfee.pdf",128456]]],
      ["Geography", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/GEOGRAPHY_I_5c581d947d.pdf",97267],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/GEOGRAPHY_II_64091b2223.pdf",110232]]],
      ["History", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/HISTORY_I_d9e85f5a63.pdf",103321],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/HISTORY_II_7e6c137ccf.pdf",113181]]],
      ["Political Science", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/POL_SCI_I_e6fefa0474.pdf",107534],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/POL_SCI_II_a2e3e27be8.pdf",94474]]],
      ["Psychology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PSYCHOLOGY_I_e728c2ff87.pdf",121697],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PSYCHOLOGY_II_16de0d564f.pdf",129279]]],
      ["Public Admin", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PUBLIC_ADMN_I_2ed0269e4f.pdf",121291],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PUBLIC_ADMN_II_acde69ebec.pdf",158963]]],
      ["Sociology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/SOCIOLOGY_I_8a3cfad727.pdf",109127],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/SOCIOLOGY_II_6809617938.pdf",98504]]],
    ]],
    ["2009", [
      ["Anthropology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/ANTHROPLOGY_P_1_2009_786d03b3d2.pdf",502614],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/ANTHROPOLOGY_P_2_2009_9522837816.pdf",750973]]],
      ["Commerce", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/COMMERCE_P_1_2009_47b62a198b.pdf",2240942],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/COMMERCE_P_2_2009_700c1ceef5.pdf",703518]]],
      ["Geography", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/GEOGRAPHY_P_1_2009_5c7b9460e8.pdf",965285],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/GEOGRAPHY_P_2_2009_84113fff81.pdf",806217]]],
      ["History", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/HISTORY_P_1_2009_86ff921520.pdf",638765],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/HISTORY_P_2_2009_7ca556dc21.pdf",1018606]]],
      ["Political Science", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/POLITICAL_SCIENCE_P_1_2009_fe132c4ca0.pdf",107583],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/POLITICAL_SCIENCE_P_2_2009_ea2d0cfc13.pdf",102958]]],
      ["Psychology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PSYCHOLOGY_I_8e79f33ac7.pdf",105272],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PSYCHOLOGY_II_bfaed25b63.pdf",99373]]],
      ["Public Admin", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PUBLIC_ADMN_P_1_2009_9640868062.pdf",940645],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/PUBLIC_ADMN_P_2_2009_24f6d31a58.pdf",995702]]],
      ["Sociology", [["Question Paper I","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/SOCIOLOGY_P_1_2009_bf32f495b6.pdf",86069],["Question Paper II","https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/SOCIOLOGY_P_2_2009_2c640d641c.pdf",82889]]],
    ]],
  ] },
];

// The optional subjects under one name each (the official list names a subject differently from year to year: "Commerce" and
// "Commerce and Accountancy", "PSIR" and "Political Science", "Public Admin", " Anthropology"), UPSC's own names, so the page's
// subject filter finds every year of a subject.
const SUBJECT = { Commerce: 'Commerce and Accountancy', PSIR: 'Political Science and International Relations', 'Political Science': 'Political Science and International Relations', 'Public Admin': 'Public Administration' };
for (const set of PYQ_SETS) if (set.subjects) for (const yr of set.subjects) for (const row of yr[1]) row[0] = SUBJECT[row[0].trim()] || row[0].trim();

// The official page's text, verbatim: its introduction (the two paragraphs above its first heading and the section under it,
// together, as on the fee structure page), the benefits (its related posts table is not on our page, user 2026-12-11). A paragraph is a string or an array of strings,
// bold runs ({b}) and links ({a, href}); links to pages we do not have yet go to the official site.
const VR = 'https://vajiramandravi.com';
export const PYQ_TEXT = {
  intro: {
    id: 'about',
    title: 'UPSC Previous Year Papers',
    // the band's picture (ours, not the official page's): the homepage Resources card's cutout of a question booklet and answer sheet
    image: '/assets/img/resources/cutout/previous-year-papers.webp',
    paragraphs: [
      ['In the journey to cracking the Civil Services Examination, ', { b: 'UPSC Previous Year Question Papers' }, ' play an important role. They offer valuable insights into the exam pattern, question types, priority areas, and time management strategies. Moreover, they provide a means for aspirants to assess their progress and build confidence. Aspirants should incorporate the practice of solving UPSC Previous Year Papers into their study routine, making it an integral part of their preparation strategy. In doing so, they enhance their chances of mastering this challenging examination and realising their dream of serving the nation in prestigious administrative roles.'],
      ['Every year, thousands of aspirants strive to crack this examination to secure prestigious positions in the Indian Administrative Service, Indian Police Service, and various other central services. Among the myriad resources available for CSE preparation, UPSC previous year question papers stand out as invaluable assets. On this page, you can download the ', { b: 'last 10 years UPSC question papers PDF' }, ' and understand how they aid aspirants in their journey toward success.'],
      "UPSC previous year question papers offer a window into the variety of question types that the Commission employs. UPSC Questions are designed to test candidates' analytical, problem-solving, and decision-making abilities. These may include multiple-choice questions, essay-type questions, and those requiring subjective responses. By reviewing past papers, aspirants can identify common question structures and practice answering them effectively.",
    ],
  },
  benefits: {
    id: 'benefits',
    title: 'Why Solve Previous Year Papers',
    lead: ['Solving UPSC previous year question papers is one of the most important things you can do to ', { a: 'prepare for the UPSC exam', href: `${VR}/upsc-exam/how-to-prepare-for-upsc/` }, ". Here are some of the benefits of solving previous year's question papers:"],
    items: [
      // [heading, text]: the short headings (user 2026-12-11, "lets make the content short including the headline"), and under them the
      // official points' text after their first sentence, verbatim (user 2026-12-11, "lets add a bit more copy in the cards"; was one short
      // line each, ours)
      ['Know the exam pattern', ['The ', { a: 'UPSC exam', href: `${VR}/upsc-exam/` }, ' is a very competitive exam, and the question paper is designed to test your knowledge and understanding of a wide range of subjects. By solving UPSC previous year question papers, you will get a good idea of the type of questions that are asked, the level of difficulty, and the time it takes to answer them.']],
      ['Find your weak areas', 'As you solve UPSC previous year papers, you will start to identify your strengths and weaknesses in different subjects. This will help you to focus your studies on the areas where you need the most improvement.'],
      ['Manage your time', 'The UPSC CSE is a three-hour exam, and you will need to manage your time wisely in order to answer all of the questions. By solving previous year question papers, you will get a better understanding of how much time you need to spend on each question.'],
      ['Build confidence', 'The more you practice, the more confident you will become in your ability to answer the questions in the exam. Solving UPSC previous year question papers is a great way to build your confidence and prepare for the actual exam.'],
    ],
  },
};
