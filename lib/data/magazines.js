// The study-material magazine pages (user 2026-12-05): one template, MagazinePage, for The Recitals, then Yojana and Kurukshetra.
// Each magazine is one entry in MAGAZINES; components only read magazineView(slug). Issues come from the official page
// (vajiramandravi.com/upsc-study-materials/<slug>/, 5 Dec 2026): [month 'YYYY-MM', PDF link, size in MB (read from the file)].
// Covers are public/assets/img/magazines/<cover dir>/<month>.webp (480px, from the official site); a month listed in `noCover`
// has none yet and gets the drawn cover.

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const RECITALS_ISSUES = [
  ['2026-10', 'https://sgp1.digitaloceanspaces.com/vajiramias/the_recitals_monthly_current_affairs_magazine_9d3a89f386.pdf', 29.2],
  ['2026-09', 'https://sgp1.digitaloceanspaces.com/vajiramias/The_Recitals_September_c120d2e239.pdf', 38.2],
  ['2026-08', 'https://sgp1.digitaloceanspaces.com/vajiramias/the_Recital_August_2026_1d736b8d64.pdf', 24.8],
  ['2026-07', 'https://sgp1.digitaloceanspaces.com/vajiramias/Recitals_July2026_fb676a8ae1.pdf', 21.3],
  ['2026-06', 'https://sgp1.digitaloceanspaces.com/vajiramias/Recital_June2026_f87319ee08.pdf', 28.8],
  ['2026-05', 'https://sgp1.digitaloceanspaces.com/vajiramias/Recitals_May_9fcac46786.pdf', 23.3],
  ['2026-04', 'https://sgp1.digitaloceanspaces.com/vajiramias/The_Recitas_April_e5e82849e3.pdf', 19.3],
  ['2026-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_March2026_6ae82ffdc4.pdf', 22.2],
  ['2026-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/RECITALS_Feb_2026_fca0978dbe.pdf', 18.6],
  ['2026-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recital_January_f4b9b3a8c2.pdf', 18.5],
  ['2025-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Recital_December_2025_4bf1164161.pdf', 29.7],
  ['2025-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recital_November_2025_041d559513.pdf', 18.9],
  ['2025-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_Oct_2025_aadbea55c6.pdf', 21.0],
  ['2025-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Recitals_September_c7fe5044de.pdf', 27.5],
  ['2025-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_August2025_07b0a438c3.pdf', 10.2],
  ['2025-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/RECITALS_July_2025_cd862eff73.pdf', 18.2],
  ['2025-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Recitals_June_9300a9962b.pdf', 17.5],
  ['2025-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_May_2025_5306dd4976.pdf', 30.2],
  ['2025-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Recitals_April_25_merged_178eaa3b94.pdf', 45.2],
  ['2025-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recital_March_2025_1ede07a72c.pdf', 36.2],
  ['2025-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/RECITALS_Cover_page_2025_Feb_d09cab0c17.pdf', 26.7],
  ['2025-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Recitals_jan_25_2_aea2e28071_ea91e0f63f.pdf', 9.4],
  ['2024-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_Dec_2024_08_01_5b2a8b8dd0.pdf', 31.0],
  ['2024-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Recital_Nov_Merged_e9302c4c33.pdf', 6.3],
  ['2024-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Recitals_Oct_24_932648bbe6.pdf', 6.1],
  ['2024-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/RECITALS_Sept_c9a7939a4a.pdf', 6.0],
  ['2024-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_Aug_240cf94c63.pdf', 11.6],
  ['2024-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Cover_Page_Recitals_merged_dc942de231.pdf', 12.6],
  ['2024-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/June_RECITALS_01_merged_da5977274b.pdf', 10.6],
  ['2024-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_May2024_updated_c8abecc534.pdf', 6.2],
  ['2024-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Recitals_April_4af2e15ada.pdf', 6.2],
  ['2024-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_March_24_pdf_65245bb587.pdf', 5.5],
  ['2024-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_Feb_2024_final_b731031d67.pdf', 6.1],
  ['2024-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_January_2024_1_cc8aff0999.pdf', 6.2],
  ['2023-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_December_2023_4fb4550db5.pdf', 5.4],
  ['2023-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recital_Nov_2023_1_2c0a8d37f9.pdf', 6.0],
  ['2023-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_Oct_2023_9ee1ef0bcc.pdf', 5.2],
  ['2023-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Recitals_September_23_8893a2079f.pdf', 15.3],
  ['2023-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Recitals_August_2023_f18d7d693c.pdf', 5.7],
  ['2023-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/recitals_july_2023_merged_0de7efe1fe.pdf', 8.1],
  ['2023-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_June_2023_new_cfadc53d7f.pdf', 6.2],
  ['2023-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_May_2023_new_8645c736a8.pdf', 6.9],
  ['2023-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Vajiram_April_2023_Recitals_f2695f4aca.pdf', 7.1],
  ['2023-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Vajiram_The_Recitals_Current_Affairs_March_2023_0427499f92.pdf', 7.2],
  ['2023-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_Feb_2023_13e78148c2.pdf', 8.6],
  ['2023-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_January_2023_119af1e74e.pdf', 7.5],
  ['2022-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_December_2022_Vajiram_IAS_cea40a635f.pdf', 7.8],
  ['2022-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_Nov_2022_2f103e63cf.pdf', 7.8],
  ['2022-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_October_2022_Vajiram_b349a53b79.pdf', 6.7],
  ['2022-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_September_2022_46840d27c3.pdf', 6.9],
  ['2022-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_august_2022_fa29d9031c.pdf', 9.6],
  ['2022-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_july_2022_c32ece93df.pdf', 4.9],
  ['2022-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_june_2022_6571b58e26.pdf', 17.8],
  ['2022-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_may_2022_77ac6e6acf.pdf', 38.8],
  ['2022-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_april_2022_586808a9c2.pdf', 4.9],
  ['2022-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_march_2022_vajiram_0c9352d601.pdf', 19.2],
  ['2022-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_february_2022_vajiram_3aafa2e23d.pdf', 27.2],
  ['2022-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_january_2022_vajiram_753bd8d545.pdf', 19.0],
  ['2021-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_december_2021_vajiram_01aeae2028.pdf', 3.9],
  ['2021-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_november_2021_vajiram_f7dcaffd0d.pdf', 4.8],
  ['2021-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_october_2021_vajiram_f2b7e49a1f.pdf', 5.7],
  ['2021-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_september_2021_vajiram_fa427ca70e.pdf', 5.1],
  ['2021-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_august_2021_vajiram_a9d2ffce17.pdf', 3.3],
  ['2021-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_july_2021_vajiram_067739354b.pdf', 2.4],
  ['2021-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_june_2021_vajiram_5e58b5a057.pdf', 2.5],
  ['2021-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_may_2021_vajiram_f6a347203f.pdf', 2.0],
  ['2021-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_april_2021_vajiram_a73606726d.pdf', 2.3],
  ['2021-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_march_2021_vajiram_1e28df5cc5.pdf', 3.4],
  ['2021-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_february_2021_vajiram_abff3b4d8a.pdf', 2.5],
  ['2021-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_january_2021_vajiram_a8bedb90c6.pdf', 3.2],
  ['2020-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_december_2020_vajiram_239404ebb1.pdf', 2.4],
  ['2020-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_november_2020_vajiram_e6c567dd41.pdf', 4.1],
  ['2020-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_october_2020_vajiram_c1c3c6ec38.pdf', 4.4],
  ['2020-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_september_2020_vajiram_971601d4d6.pdf', 2.3],
  ['2020-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_august_2020_vajiram_10b08713a3.pdf', 2.1],
  ['2020-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_july_2020_vajiram_bead063c4e.pdf', 3.8],
  ['2020-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_june_2020_vajiram_dd2d555567.pdf', 2.1],
  ['2020-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_may_2020_vajiram_2664e02690.pdf', 2.5],
  ['2020-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_april_2020_vajiram_d0f2962f64.pdf', 1.9],
  ['2020-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_march_2020_vajiram_51d7d68675.pdf', 1.9],
  ['2020-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_february_2020_vajiram_8da73d5a88.pdf', 2.7],
  ['2020-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_january_2020_vajiram_c5f6d59e05.pdf', 3.0],
  ['2019-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_december_2019_vajiram_a96764417b.pdf', 2.8],
  ['2019-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_november_2019_3e1cf02c9a.pdf', 2.6],
  ['2019-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_october_2019_5e51fdc8c8.pdf', 1.8],
  ['2019-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/September_2019_The_Recitals_e8c40d59d9.pdf', 1.4],
  ['2019-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_august_2019_7b3742c728.pdf', 1.3],
  ['2019-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_july_2019_f413152195.pdf', 1.6],
  ['2019-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_june_2019_49a6a61e8d.pdf', 1.4],
  ['2019-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_may_2019_c9ae17f549.pdf', 1.5],];

// The fourth field is the issue's topic (user 2026-12-10, "add the name of the magazine also like the citizen empowerment aug 2026"),
// read from page 1 of each summary PDF on 10 Dec 2026: the cover's title where the PDF opens with a cover (September 2020, and
// September 2021 on), else the PDF's first heading (its first article). Cut to one short line, the subject alone (user 2026-12-10, "add a one
// line title no need of long explanations"): 'Rural Poverty', not 'Addressing Rural Poverty: Livelihood Development and Diversification'. 2020-06
// repeats April 2020's: the official page links the same file for both months
const YOJANA_ISSUES = [
  ['2026-08', 'https://vajiramias.sgp1.digitaloceanspaces.com/Yojana_Summary_August_2026_024f3210a8.pdf', 0.6, 'Citizen Empowerment'],
  ['2026-07', 'https://vajiramias.sgp1.digitaloceanspaces.com/Yojana_Summary_July_2026_f01237f4fb.pdf', 0.6, 'Viksit Bharat @2047'],
  ['2026-06', 'https://vajiramias.sgp1.digitaloceanspaces.com/Yojana_Summary_June_2026_7423d2fd16.pdf', 0.6, 'Naxal-Free Bharat'],
  ['2026-05', 'https://vajiramias.sgp1.digitaloceanspaces.com/Yojana_Summary_May_2026_46dfec96ce.pdf', 0.7, 'Skilling India'],
  ['2026-04', 'https://vajiramias.sgp1.digitaloceanspaces.com/Yojana_Summary_April_2026_8747c6fba3.pdf', 0.9, 'Futuristic Science and Tech'],
  ['2026-03', 'https://vajiramias.sgp1.digitaloceanspaces.com/Yojana_Summary_March_2026_98d9d5bc2e.pdf', 0.9, 'Force Multiplier'],
  ['2026-02', 'https://vajiramias.sgp1.digitaloceanspaces.com/Yojana_Summary_Feb_2026_05fee3b073.pdf', 1, 'Wellness Matters'],
  ['2026-01', 'https://vajiramias.sgp1.digitaloceanspaces.com/Yojana_Summary_January_2026_2ec0cb1242.pdf', 0.8, 'The Republic'],
  ['2025-12', 'https://vajiramias.sgp1.digitaloceanspaces.com/Yojana_Summary_December_2025_01aa7e0b06.pdf', 0.6, 'Champions 2025'],
  ['2025-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_November_2025_232cf856f6.pdf', 0.4, 'Indian Cinema'],
  ['2025-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_October_2025_6cffd4b9b1.pdf', 0.6, 'Education for a New India'],
  ['2025-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_September_2025_bdb4a5f4d0.pdf', 0.7, 'Water and Sanitation'],
  ['2025-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_August_2025_68e24f59b0.pdf', 0.5, 'New Frontiers of Freedom'],
  ['2025-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_July_2025_9ba41e9555.pdf', 0.6, 'Towards Viksit Bharat'],
  ['2025-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_June_2025_a958792c52.pdf', 0.7, 'Operation Sindoor'],
  ['2025-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_May_2025_e8313b6395.pdf', 0.5, 'Media and Entertainment'],
  ['2025-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_April_2025_dbd81af329.pdf', 0.6, 'Skilling India’s Workforce'],
  ['2025-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Sumamry_March_2025_1058b9c2e7.pdf', 0.6, 'Union Budget 2025-26'],
  ['2025-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_February_2025_6647cc9d95.pdf', 0.8, 'Energy Sector in India'],
  ['2025-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_January_2025_fc036ff000.pdf', 0.5, 'Indian Knowledge System'],
  ['2024-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_December_2024_f2a077a24b.pdf', 0.6, 'Year-End Special'],
  ['2024-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_November_2024_9878758281_8f276872d4.pdf', 0.6, 'Constitution and Law'],
  ['2024-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_October_2024_dc0d752b82_69794017ea.pdf', 0.8, '10 Years of Swachh Bharat'],
  ['2024-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_September_2024_06c536ec9b.pdf', 1, 'Union Budget 2024-25'],
  ['2024-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_August_2024_aacc2810c0.pdf', 0.5, 'Dawn of Freedom'],
  ['2024-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_July_2024_ea6487d349.pdf', 0.5, 'Food Processing'],
  ['2024-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_June_2024_9e2fb8b567.pdf', 0.5, 'Forts of India'],
  ['2024-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_May_2024_33a53139be.pdf', 0.4, 'Weaves of India'],
  ['2024-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_April_2024_cab25059a9.pdf', 0.6, 'Our Ecosystem'],
  ['2024-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_March_2024_2_02b0e98ad9.pdf', 0.4, 'Digital Art and Culture'],
  ['2024-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_February_2024_8371408b73.pdf', 0.5, 'Artificial Intelligence'],
  ['2024-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_January_2024_36b270c9d6.pdf', 0.5, 'Ease of Doing Business'],
  ['2023-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_December_2023_9ad3abc684.pdf', 0.6, 'Year-End Special'],
  ['2023-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_November_2023_abaec6e94d.pdf', 0.7, 'G20 India'],
  ['2023-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_October_2023_1_0268964c81.pdf', 0.6, 'Infrastructure'],
  ['2023-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_September_2023_a1d89031f4.pdf', 0.7, 'Governance and Reforms'],
  ['2023-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_August_2023_bafad1ad98.pdf', 0.6, 'Azadi Ka Amrit Mahotsav'],
  ['2023-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_July_2023_7255e21f43.pdf', 0.6, 'Cooperation to Prosperity'],
  ['2023-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_June_2023_9d4dc184cf.pdf', 0.7, 'Holistic Well-Being'],
  ['2023-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_April_2023_4245bb031e.pdf', 0.4, 'Startup India'],
  ['2023-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_February_2023_99ad8468b9.pdf', 0.4, 'Youth and Sports'],
  ['2023-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_January_2023_88d9ce1c55.pdf', 0.4, 'Millets'],
  ['2022-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_December_2022_11fe8488fa.pdf', 0.4, 'Architecture'],
  ['2022-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_Nov_2022_0c59dd070f.pdf', 0.4, 'Indian Maritime'],
  ['2022-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_October_2022_c1517f59ba.pdf', 0.4, 'Our Ecosystem'],
  ['2022-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_September_2022_f29f1a2005.pdf', 0.4, 'J&K and Ladakh'],
  ['2022-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_August_2022_Vajiram_fbdf29797a.pdf', 0.4, 'Literature and Azadi'],
  ['2022-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_July_2022_Vajiram_0177772366.pdf', 0.4, 'Tribals in India'],
  ['2022-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_June_2022_Vajiram_94bfcc233f.pdf', 0.4, 'New-Age Tech'],
  ['2022-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_May_2022_Vajiram_cc1d63a9e5.pdf', 0.4, 'Social Security'],
  ['2022-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_April_2022_Vajiram_14311b6a22.pdf', 0.4, 'Fintech'],
  ['2022-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_March_2022_Vajiram_05453f6f95.pdf', 0.5, 'Union Budget 2022-23'],
  ['2022-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_February_2022_Vajiram_d8feb6ef2d.pdf', 0.7, 'National Education Policy'],
  ['2022-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_January_2022_Vajiram_3976e33d36.pdf', 0.4, 'Azadi Ka Amrit Mahotsav'],
  ['2021-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_December_2021_Vajiram_e00f356d80.pdf', 0.8, 'Atmanirbhar Bharat'],
  ['2021-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_November_2021_ed204bf8db.pdf', 0.7, 'Panchayati Raj'],
  ['2021-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_October_2021_58c741fc51.pdf', 0.5, 'Science and Technology'],
  ['2021-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_September_2021_61341696b6.pdf', 0.5, 'Nari Shakti'],
  ['2021-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_August_2021_a449557294.pdf', 1.1, 'Indian Bureaucracy'],
  ['2021-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_July_2021_abeec911d0.pdf', 0.7, 'North-East India'],
  ['2021-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_June_2021_705698428e.pdf', 0.3, 'Connections for Survival'],
  ['2021-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_May_2021_231074d8d9.pdf', 0.4, 'NITI Aayog and Federalism'],
  ['2021-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_April_2021_24c45b6ad6.pdf', 1.3, 'Water to Every Home'],
  ['2021-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_March_2021_521d906168.pdf', 0.4, 'Finance Commission'],
  ['2021-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_February_2021_76d0551b28.pdf', 0.4, 'Indian Oral Tradition'],
  ['2021-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_January_2021_0879de5077.pdf', 0.4, '75 Years of Independence'],
  ['2020-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_December_2020_9bcec40a59.pdf', 0.4, 'Marginalised Communities'],
  ['2020-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_November_2020_4f764ce65b.pdf', 0.4, 'Post-COVID India'],
  ['2020-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_October_2020_7aa994a2ae.pdf', 0.4, 'Foreign Policy and COVID'],
  ['2020-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_September_2020_36d2a5c805.pdf', 0.4, 'Ethics and Integrity'],
  ['2020-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_August_2020_4e1485ba7a.pdf', 0.4, 'Indian Music'],
  ['2020-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_July_2020_eeafbc1edf.pdf', 0.5, 'Ethical Wealth Creation'],
  ['2020-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_April_2020_19e63ac500.pdf', 0.4, 'Handwritten Constitution'],
  ['2020-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_May_2020_b87e4471ee.pdf', 0.3, 'Benchmarking Healthcare'],
  ['2020-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_April_2020_19e63ac500.pdf', 0.4, 'Handwritten Constitution'],
  ['2020-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_March_2020_b800533bfb.pdf', 0.4, 'Union Budget 2020-21'],
  ['2020-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_February_2020_81eb032886.pdf', 0.4, 'Science Education'],
  ['2020-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_January_2020_Vajiram_e8e9dd52e3.pdf', 0.4, 'India at COP 25'],
  ['2019-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_December_2019_395331eac6.pdf', 0.4, 'Urban Infrastructure'],
  ['2019-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_November_2019_bb28462dd0.pdf', 0.3, 'Sanitation Economy'],
  ['2019-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_October_2019_16721cf671.pdf', 0.4, 'Swadeshi and Swaraj'],
  ['2019-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_September_2019_fcba04d1a3.pdf', 0.4, 'Rural Poverty'],
  ['2019-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_August_2019_0d64111869.pdf', 1.1, 'Union Budget 2019-20'],
  ['2019-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_July_2019_2091fd4d3f.pdf', 0.4, 'Citizen E-Services'],
  ['2019-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_June_2019_b5e9c6df29.pdf', 0.4, 'Yoga and Well-Being'],
  ['2019-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_May_2019_4e8b7ea530.pdf', 0.4, 'Energy Efficiency'],
  ['2019-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_April_2019_Vajiram_1f25d6b432.pdf', 0.3, 'Handicraft Artisans'],
  ['2019-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_March_2019_Vajiram_c7adc9eec3.pdf', 0.4, 'Interim Budget 2019-20'],
  ['2019-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_February_2019_c357347ba6.pdf', 0.6, 'Power for All'],
  ['2019-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_January_2019_Vajiram_36c82ee23f.pdf', 0.5, 'Science for Society'],
  ['2018-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_December_2018_Vajiram_37c4b85146.pdf', 0.6, 'An Empowered Nation'],
  ['2018-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_Nov_2018_43dcc6785d.pdf', 0.8, 'A People’s Movement'],
  ['2018-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_October_2018_b9b2cad4c6.pdf', 0.9, 'Women-Led Development'],
  ['2018-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_September_2018_a02af23be4.pdf', 0.4, 'Employment Data'],
  ['2018-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_August_2018_fed36ae9c7.pdf', 0.2, 'An Inclusive Society'],
  ['2018-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_July_2018_8af1cb6916.pdf', 0.8, 'Affordable Housing'],
  ['2018-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_June_2018_5d8388e80c.pdf', 0.9, 'Digital Development'],
  ['2018-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_May_2018_Formatted_cfb43b971d.pdf', 0.6, 'Tackling Malnutrition'],
  ['2018-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_April_2018_be72b32fbd.pdf', 0.8, 'Growth in the North East'],
  ['2018-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_March_2018_277f63caf0.pdf', 1, 'Union Budget 2018-19'],
  ['2018-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_February_2018_Fromatted_2d980f2cb6.pdf', 0.7, 'Grievance Redressal'],
  ['2018-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_January_2018_Formatted_e410131144.pdf', 0.9, 'Banking Sector Reforms'],
  ['2017-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_December_2017_b7e00384ea.pdf', 0.7, 'Consumer Protection'],
  ['2017-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_November_2017_c699ad2d0f.pdf', 0.7, 'India’s MSME Sector'],
  ['2017-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_October_2017_e42c10b861.pdf', 0.7, 'Creating a Clean India'],
  ['2017-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Yojana_Summary_September_2017_d81d78cb2d.pdf', 0.8, 'Urban Affordable Housing'],
];

// [month, PDF, MB, cover title]. Since 9 Dec 2026 every month shows its first page as the cover (see the entry); the topic is kept for
// the drawn cover, should a month have no image (a new month before its cover is made). Until then the drawn cover printed it: the
// summary's opening heading, the part before any colon, read from the PDFs on 5 Dec 2026 (spacing and spelling tidied: SOCAL,
// DEVLOPMENT, PANCHYATI, CHALLENGESAND; the five that ran past four lines on a cover cut to their core phrase: Jan 2026, Dec and
// Oct 2024, May 2022, Mar 2020; user 2026-12-05, "find the proper cover image instead of keeping it plain")
const KURUKSHETRA_ISSUES = [
  // the fourth field is the card's one-line title (user 2026-12-10, "add a one line title no need of long explanations"): each PDF's
  // opening heading cut to its subject ('Save the Farm' for 'SAVE THE FARM, SAVE THE FUTURE')
  // April to August 2026 added 9 Dec 2026 from the official page (user, "reflect the same changes"): sizes from the files (MiB)
  ['2026-08', 'https://vajiramias.sgp1.digitaloceanspaces.com/Kurukshetra_Summary_Aug_2026_23c4eb8ec5.pdf', 0.5, 'Save the Farm'],
  ['2026-07', 'https://vajiramias.sgp1.digitaloceanspaces.com/Kurukshetra_Summary_July_2026_24a062fdae.pdf', 0.5, 'Cultural Diversity'],
  ['2026-06', 'https://vajiramias.sgp1.digitaloceanspaces.com/Kurukshetra_Summary_June_2026_43b671f08e.pdf', 0.4, 'Democratising Technology'],
  ['2026-05', 'https://vajiramias.sgp1.digitaloceanspaces.com/Kurukshetra_Summary_May_2026_292c0790cd.pdf', 0.5, 'Nurturing Young Minds'],
  ['2026-04', 'https://vajiramias.sgp1.digitaloceanspaces.com/Kurukshetra_Summary_April_2026_e858f4bf7e.pdf', 0.6, 'Digital Empowerment'],
  ['2026-03', 'https://vajiramias.sgp1.digitaloceanspaces.com/Kurukshetra_Summary_March_2026_3dd2e7b59c.pdf', 0.6, 'From Reform to Results'],
  ['2026-02', 'https://vajiramias.sgp1.digitaloceanspaces.com/Kurukshetra_Summary_Feb_2026_804723a903.pdf', 0.6, 'Rural Sports'],
  ['2026-01', 'https://vajiramias.sgp1.digitaloceanspaces.com/Kurukshetra_Summary_Jan_2026_bba4d3e7df.pdf', 0.6, 'Start-ups in Education'],
  ['2025-12', 'https://vajiramias.sgp1.digitaloceanspaces.com/Kurukshetra_Summary_Dec_2025_6aff3a3db8.pdf', 0.7, 'Khadi Innovations'],
  ['2025-11', 'https://vajiramias.sgp1.digitaloceanspaces.com/Kurukshetra_Summary_Nov_2025_ff274c5225_14433599f6.pdf', 0.6, 'Rural Ecotourism'],
  ['2025-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_October_2025_ab2f45fd82.pdf', 0.4, 'Rashtriya Poshan Maah'],
  ['2025-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_Sept_2025_83c727b66e.pdf', 0.6, 'ELI Schemes and Jobs'],
  ['2025-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_Aug_2025_8bb5750e8e.pdf', 0.3, 'Agriculture 4.0'],
  ['2025-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_July_2025_1ccd17d46f.pdf', 0.4, 'Cooperatives for 2047'],
  ['2025-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_June_2025_04a85378bd.pdf', 0.5, 'Cooperatives and Food'],
  ['2025-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_May_2025_49edbf5390.pdf', 0.6, 'PM Vishwakarma and MSMEs'],
  ['2025-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_Apr_2025_2774efe0ec.pdf', 0.5, 'Women in Panchayati Raj'],
  ['2025-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_March_2025_de937bde63.pdf', 0.5, 'Union Budget 2025-26'],
  ['2025-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_Feb_2025_3192b77321.pdf', 0.3, 'Fruit-Based Farming'],
  ['2025-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_Jan_2025_0d031f035a.pdf', 0.4, 'ISRO and Rural India'],
  ['2024-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_Dec_2024_689bfb9e62.pdf', 1, 'Skills and Enterprise'],
  ['2024-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_Nov_2024_2422fe0d70.pdf', 1.2, 'Social Security'],
  ['2024-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_Oct_2024_451871e50c.pdf', 0.4, 'Fighting Malnutrition'],
  ['2024-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_Sept_2024_bb5d533add.pdf', 0.4, 'Union Budget 2024-25'],
  ['2024-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/kurukshetra_Summary_Aug_2024_3a2865ae57.pdf', 0.4, 'Digital Education'],
  ['2024-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/kurukshetra_Summary_July_2024_6dab7d263a.pdf', 0.4, 'Lakhpati Didis'],
  ['2024-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/kurukshetra_Summary_June_2024_36b57ebc10.pdf', 0.4, 'Preserving Tribal Culture'],
  ['2024-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_May_2024_70d5bc9de9.pdf', 0.3, 'Green Technologies'],
  ['2024-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_April_2024_6838614d3d.pdf', 0.3, 'Rural Tourism'],
  ['2024-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_March_2024_d31a85de3e.pdf', 0.4, 'Digital Farming'],
  ['2024-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_Feb_2024_54b1ffc657.pdf', 0.4, 'Food Storage Systems'],
  ['2024-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_Jan_2024_6c251e9bfc.pdf', 0.4, 'Rural Start-ups'],
  ['2023-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_December_2023_4ae14c2f04.pdf', 0.5, 'Self-Reliant Villages'],
  ['2023-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_Nov_2023_071f4bf326.pdf', 0.4, 'Rural Sports Talent'],
  ['2023-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_October_2023_35defd5ddf.pdf', 0.4, 'Green and Clean Villages'],
  ['2023-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_September_2023_6bb5dbb035.pdf', 0.5, 'Make in India and Youth'],
  ['2023-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_August_2023_f0f9b350d6.pdf', 0.5, 'Women and Child Nutrition'],
  ['2023-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_July_2023_dox_1d1ed84ef2.pdf', 0.6, 'Sustainable Agriculture'],
  ['2023-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_June_2023_4dea4e772f.pdf', 0.5, 'Water and Food Security'],
  ['2023-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_April_2023_2_3b90f18f80.pdf', 0.4, 'Panchayati Raj Institutions'],
  ['2023-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_Feb_2023_5d58997c7c.pdf', 0.4, 'Renewable Resources'],
  ['2023-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_Jan_2023_a1a08a3cb2.pdf', 0.5, 'Sahkar se Samriddhi'],
  ['2022-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_December_2022_2d1b82a365.pdf', 0.5, 'The Digital Divide'],
  ['2022-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_Nov_2022_1_8a3db03d35.pdf', 0.4, 'Healthcare Innovation'],
  ['2022-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_Oct_2022_b13e33d2a5.pdf', 0.6, 'Agripreneurship'],
  ['2022-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_Sept_2022_249da8a91c.pdf', 0.6, 'Tribal Life and Culture'],
  ['2022-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_August_2022_Vajiram_59d02a9336.pdf', 0.4, 'Rural Industries'],
  ['2022-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_July_2022_Vajiram_e80c76b924.pdf', 0.4, 'Water Resources'],
  ['2022-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_June_2022_Vajiram_f58e590d4f.pdf', 0.4, 'Rural Tourism'],
  ['2022-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_May_2022_Vajiram_4bff0d0c06.pdf', 0.5, 'Rural Connectivity'],
  ['2022-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_April_2022_Vajiram_a3078ad25f.pdf', 0.4, 'Rural Women'],
  ['2022-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_March_2022_Vajiram_05f458d386.pdf', 0.4, 'Union Budget 2022-23'],
  ['2022-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_February_2022_Vajiram_6c31d5ace4.pdf', 0.4, 'Universal Health Coverage'],
  ['2022-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_Janaury_2022_Vajiram_8015992ff3.pdf', 0.4, 'Agriculture'],
  ['2021-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_December_2021_Vajiram_bd5ad6211e.pdf', 0.5, 'Skilling for the Future'],
  ['2021-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_November_2021_Vajiram_34f6020682.pdf', 1.1, 'Sports in Rural Areas'],
  ['2021-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_October_2021_Vajiram_b0e65a4b9e.pdf', 0.4, 'Rural Transformation'],
  ['2021-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_September_2021_Vajiram_e17ca46ef9.pdf', 0.4, 'Rural Product Marketing'],
  ['2021-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_August_2021_Vajiram_2d9246e80f.pdf', 0.4, 'Agriculture in India'],
  ['2021-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_July_2021_Vajiram_feab930733.pdf', 1, 'Physical Infrastructure'],
  ['2021-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_June_2021_Vajiram_4675c2ad03.pdf', 0.4, 'Inclusive Rural Growth'],
  ['2021-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_May_2021_Vajiram_4aaed4513c.pdf', 0.4, 'Innovation and Enterprise'],
  ['2021-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_April_2021_Vajiram_69996eb8cb.pdf', 0.5, 'Cultural Heritage'],
  ['2021-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_March_2021_Vajiram_a0d5d79622.pdf', 1.2, 'Investment and Jobs'],
  ['2021-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_February_2021_Vajiram_8bc3b37b0d.pdf', 1, 'Empowering Youth'],
  ['2021-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_January_2021_Vajiram_8c5c971079.pdf', 0.3, 'Holistic Rural Development'],
  ['2020-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_December_2020_Vajiram_e6ecdffe22.pdf', 0.4, 'Digital India'],
  ['2020-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_November_2020_Vajiram_185d5dc4bb.pdf', 1.1, 'Self-Reliant Enterprise'],
  ['2020-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_October_2020_Vajiram_beafc81de0.pdf', 0.3, 'Water Conservation'],
  ['2020-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_September_2020_Vajiram_3d62dc8102.pdf', 0.4, 'Agricultural Research'],
  ['2020-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_August_2020_Vajiram_1814238159.pdf', 0.4, 'Rebooting Rural Economy'],
  ['2020-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_July_2020_Vajiram_1506502638.pdf', 0.4, 'MGNREGA'],
  ['2020-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_June_2020_Vajiram_c3c1a7013a.pdf', 0.4, 'Water Management'],
  ['2020-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_May_2020_Vajiram_c51f3ea0dd.pdf', 0.4, 'Women in Agriculture'],
  ['2020-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_April_2020_Vajiram_40f4ed0604.pdf', 0.6, 'Rural Employment'],
  ['2020-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_March_2020_Vajiram_457631bb1d.pdf', 0.4, 'Union Budget 2020-21'],
  ['2020-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_February_2020_Vajiram_0dc1c3bb57.pdf', 0.3, 'Skills and Enterprise'],
  ['2020-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_January_2020_Vajiram_ff07043aff.pdf', 0.5, 'Health and Nutrition'],
  ['2019-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_December_2019_d045a6f07d.pdf', 0.4, 'Agro-Industries'],
  ['2019-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_November_2019_3a4fd2b862.pdf', 0.3, 'Rural Education'],
  ['2019-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_October_2019_b9f723836f.pdf', 0.4, 'Agriculture Reforms'],
  ['2019-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_September_2019_16a72a1d87.pdf', 0.4, 'Social Security Schemes'],
  ['2019-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_August_2019_8f84361bb1.pdf', 0.4, 'Union Budget 2019-20'],
  ['2019-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_July_2019_c57f4dc640.pdf', 0.3, 'Non-Farm Sector'],
  ['2019-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_June_2019_ec963bc057.pdf', 0.3, 'Safe Drinking Water'],
  ['2019-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_May_2019_b99f68713e.pdf', 0.4, 'Organic Farming'],
  ['2019-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_April_2019_fd24dbcaf3.pdf', 0.4, 'Rural Tourism'],
  ['2019-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_March_2019_2dfa72b98d.pdf', 0.4, 'Interim Budget 2019-20'],
  ['2019-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_February_2019_4e4055fd25.pdf', 0.4, 'Developing Agriculture'],
  ['2018-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_December_2018_3f9d976f74.pdf', 0.9, 'Technology in Rural Plans'],
  ['2018-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_November_2018_1dad6ce80a.pdf', 1, 'Ayushman Bharat'],
  ['2018-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_October_2018_6f0ccd2be4.pdf', 0.8, 'KVIC and Rural Economy'],
  ['2018-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_Septemeber_2018_408d9e9dc5.pdf', 0.8, 'Agriculture and Villages'],
  ['2018-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_August_2018_b2c005f117.pdf', 0.7, 'Transport Infrastructure'],
  ['2018-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_July_2018_8620646bb1.pdf', 0.7, 'Panchayati Raj'],
  ['2018-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_June_2018_f7d390ea59.pdf', 0.9, 'Agriculture Priorities'],
  ['2018-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_May_2018_Formatted_1ff67996cf.pdf', 1, 'Space Technology'],
  ['2018-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_Apr_2018_Formatted_e3cd9a76be.pdf', 0.8, 'Allied Sectors'],
  ['2018-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_Mar_2018_Formatted_ad7212d60c.pdf', 0.6, 'Citizen-Centric Growth'],
  ['2018-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_Feb_2018_Formatted_0469dde002.pdf', 0.8, 'Doubling Farmers’ Income'],
  ['2018-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Jan_2018_Formatted_7e8be17ffc.pdf', 0.9, 'Empowering Rural Women'],
  ['2017-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_Dec_2017_Formatted_6dedae2451.pdf', 0.7, 'Rural Tourism'],
  ['2017-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_November_2017_73f5751e2f.pdf', 0.8, 'More Crop Per Drop'],
  ['2017-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_October_2017_ed6fe881e2.pdf', 0.6, 'Investing in Swachhta'],
  ['2017-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Kurukshetra_Summary_September_2017_a6ff31800e.pdf', 0.7, 'Skill India'],
];

// GS Mains Probable, a yearly booklet, newest first: ['YYYY-P' (year and part; 2021 was one booklet, 'YYYY'), PDF link, size in MB
// (read from each file's headers, 7 Dec 2026)], in the official page's order (gs-mains-probable/, read 7 Dec 2026)
const MAINS_PROBABLE_EDITIONS = [
  ['2026-1', 'https://sgp1.digitaloceanspaces.com/vajiramias/GS_MAINS_PROBABLES_2026_Part_1_721c8aaac3.pdf', 28.2],
  ['2026-2', 'https://sgp1.digitaloceanspaces.com/vajiramias/GS_Main_Probables_2026_Part_2_bed9add143.pdf', 10.3],
  ['2025-1', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/GS_MAINS_PROBABLES_Part_1_2d03d116fe.pdf', 12.4],
  ['2025-2', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/GS_MAINS_PROBABLES_2025_Part_II_b79716fa2a.pdf', 4.0],
  ['2024-1', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/GS_Mains_Probable_2024_f17216ff11.pdf', 16.2],
  ['2024-2', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/GS_Mains_Part_2_Cover_Page_merged_84a97875bc.pdf', 5.8],
  ['2023-1', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Vajiram_Mains_Probable_2023_Part_1_807a95185c.pdf', 10.7],
  ['2023-2', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Mains_Probable_Part_2_7c5dd63b7d.pdf', 4.8],
  ['2022-1', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/gs_mains_probable_2022_part_1_a822b69d4b.pdf', 7.8],
  ['2022-2', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/gs_mains_probable_2022_part_2_40430e1036.pdf', 3.6],
  ['2021', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/gs_mains_probable_2021_ddfdb04799.pdf', 5.3],
];

const OFFICIAL = 'https://vajiramandravi.com/upsc-study-materials/';

export const MAGAZINE_PAGE = {
  home: 'Home',
  crumb: 'Study materials',
  back: { label: 'Back', href: '/' },
  latest: 'Latest issue',
  published: 'Published',
  // Read, Download and Share on every issue (user 2026-12-05, after the team's Figma archive). The host ignores a link's
  // `download`, so Download opens the PDF where it cannot save it (see magazine-actions.jsx).
  // `unit` is the magazine's word for one file: an issue (The Recitals) or a summary (Yojana, Kurukshetra)
  read: (month, unit = 'issue') => `Read the ${month} ${unit}`,
  readShort: 'Read',
  // a yearly booklet's edition card (the infographics card's one action)
  viewPdf: 'View PDF',   // the archive card's action (user 2026-12-09, "change download pdf to view pdf"; Download PDF on 2026-12-08)
  viewLabel: (label, mb) => `View the ${label} PDF, ${mb} MB`,
  downloadPdf: 'Download PDF',
  download: 'Download',
  downloadLabel: (label, mb) => `Download the ${label} PDF, ${mb} MB`,
  downloadPart: (n) => `Download Part ${n}`,   // the GS Mains Probable hero's specific downloads (user 2026-12-08)
  share: (label) => `Share the ${label} link`,
  copied: 'Link copied',
  pdf: 'PDF',
  newTab: 'opens in a new tab',
  play: 'Play the video',
  // the archive's filter bar (the shared FilterBar of /courses and /answer-sheets, without its search: Year, Month and Sort
  // dropdowns; user 2026-12-05, "we don't need a typed search, maybe a month dropdown")
  year: 'Year',
  allYears: 'All years',
  month: 'Month',
  allMonths: 'All months',
  months: MONTHS,
  sort: 'Sort',
  newest: 'Newest first',
  oldest: 'Oldest first',
  units: { issue: ['issue', 'issues'], summary: ['summary', 'summaries'], booklet: ['booklet', 'booklets'], handout: ['handout', 'handouts'] },
  // a yearly booklet in parts (GS Mains Probable): "2026 Part 1"
  part: (n) => `Part ${n}`,
  showing: (page, pages, n, noun) => (pages > 1 ? `${n} ${noun}, page ${page} of ${pages}` : `${n} ${noun}`),
  // the archive's pages (user 2026-12-09, "we need a pagination in our style"; was Show more)
  pages: 'Issue pages',
  prevPage: 'Previous page',
  nextPage: 'Next page',
  pageN: (n) => `Page ${n}`,
  none: 'Nothing for that month and year.',
  noneSearch: 'Nothing matches that search.',
  // the archive's typed search where the cards carry topics (Yojana; user 2026-12-10, "add a search option like the course detail page in mob and desktop")
  searchLabel: 'Search by topic or month',
  // a yearly booklet's filters (GS Mains Probable)
  partLabel: 'Part',
  allParts: 'All parts',
  noneEdition: 'Nothing for that year and part.',
  clear: 'Clear filters',
  years: 'Issues by year',
  latestTag: 'Latest',
  more: 'Read more',
  less: 'Show less',
};

export const MAGAZINES = {
  'monthly-current-affairs-magazine': {
    name: 'The Recitals',
    covers: 'recitals',
    // every month has its cover: 2024-09 came from the official page on 9 Dec 2026 (user, "why this version has no cover"; it was `noCover`, drawn)
    meta: {
      title: 'Monthly Current Affairs Magazine for UPSC: The Recitals | Vajiram & Ravi IAS Institute',
      description: 'The Recitals, Vajiram & Ravi’s monthly current affairs magazine for UPSC: every issue since May 2019, free to read and download as a PDF.',
    },
    h1: ['Monthly Current Affairs Magazine for UPSC', 'The Recitals'],
    lede: 'The month’s current affairs, written as Prelims and Mains questions. A new issue every month, free to read and download, with no sign-in.',
    // the official page's two paragraphs, verbatim (the content team's), in the hero as the client artifact has them, the first two
    // lines shown and the rest behind Read more (the team's Figma hero; user 2026-12-05, "follow this exact IA")
    intro: [
        'A UPSC monthly current affairs magazine is an important resource for UPSC CSE aspirants, as it helps them to remain updated with national and international developments while also deepening their understanding of social, political, and economic issues shaping India and the world. Vajiram & Ravi, one of the most reputed institutions for UPSC preparation, has introduced an innovative monthly current affairs magazine called “The Recitals.” Unlike traditional compilations, this magazine focuses on not just providing information but presenting current affairs through a question-and-answer (Q&A) format, which directly links preparation to the demands of the Prelims, Mains, and Interview stages of the UPSC exam. Every issue of The Recitals extensively covers Politics, Economy, Social Issues, Science & Technology, Environment, History, Geography, Culture, and Heritage in a systematic manner, offering aspirants comprehensive coverage for effective exam readiness.',
        'The Recitals position is designed to serve as a mentor in itself. It emphasizes analysis over rote facts, helping students grasp the underlying dynamics of each issue and thereby making them capable of producing structured and thoughtful answers in the exam. This makes The Recitals more than just a reading resource; it transforms into a tool for practice, revision, and mastery.',
    ],
    latestPublished: '2026-11-16',
    strip: [['Issues so far', '{n}'], ['Prelims MCQs a year', '600+'], ['Mains answers a year', '600+']],
    issues: RECITALS_ISSUES,
    archive: {
      // the phone sheet Yojana and Kurukshetra have: Sort first, then the month picker (user 2026-12-11, "update the sort and filter with the new one")
      sheet: 'compact',
      title: 'Every issue since May 2019',
      lead: null,   // none: the title, the hero figure and the covers say it (critic 2026-12-05); without it the first covers show on the first screen
    },
    inside: {
      title: 'What’s inside an issue',
      lead: 'Five sections, in the same order every month. Each one serves a stage of the exam.',
      icons: ['article', 'pen', 'mcq', 'bridge', 'casefile'],   // feature article, Mains answers, Prelims MCQs, Bridging gaps, the Ethics case (a case folder under a magnifying glass, user 2026-12-09; was scales)   // the course page's Who it's for panel
      items: [
        ['Feature article', 'Two or three of the month’s big issues in depth: background, stakes and the arguments on each side, for the Essay and GS Mains.'],
        ['Mains Q&A', 'Analytical answers to the month’s questions, structured the way UPSC expects, each with an “Extra Mile” block for the angle most answers miss.'],
        ['Prelims Q&A', 'UPSC-standard multiple-choice questions on the month’s news, each with a worked explanation.'],
        ['Bridging gaps', 'What doesn’t fit a question: new schemes, index rankings, committee reports and appointments, in short entries.'],
        ['Case study', 'A real administrative dilemma for GS Paper 4 (Ethics), with the stakeholders mapped and a worked answer.'],
      ],
    },
    use: {
      title: 'How to use each issue',
      lead: 'Three passes spread across the month it covers, rather than one read on the day.', // the artifact's timing, as the time budget says (content check 2026-12-11; was "in the month after it comes out")
      // a sequence over the month: laid out as steps on a timeline (MagazineUse), not cards
      steps: true,
      items: [
        ['Pass 1 · the first week', 'Read it through, pen down', 'One sitting, about 90 minutes, no notes. Mark only what you didn’t know existed: those are your real gaps.'],
        ['Pass 2 · three weeks later', 'Attempt the Prelims Q&A cold', 'Closed book, about a minute a question. Then read the explanations for what you got wrong or guessed, and keep them on one error sheet.'],
        ['Pass 3 · before the next issue', 'File the Mains notes', 'Reduce the Mains Q&A, Bridging gaps and the case study to one page per GS paper, and file it under its syllabus heading.'],
      ],
      // the artifact's time budget, under the passes
      // figures: the paragraph's three totals beside it, as the hero card's figures (user 2026-12-09, "lot of empty space in the right side … find another way" than a wider line)
      budget: { label: 'Time budget', figures: [['Per issue', '3.5 hrs'], ['A year, 12 issues', '42 hrs'], ['One-page notes a year', '12']], text: 'About three and a half hours per issue, over the month it covers: 90 minutes for the first read, 45 for the Prelims pass and an hour for the notes. Twelve issues come to about 42 hours a year, and leave you with twelve one-page notes instead of twelve unread PDFs.' },
    },
    // Why monthly (the client artifact 9soKXEEPHSmZGgv66aMChA, #why "A month's compilation beats a month of scrolling"; user
    // 2026-12-05, "follow this exact IA"): its four paragraphs (punctuation in the site's style) and four figures, in the photo split
    why: {
      // two paragraphs, the rest behind Read more, the photo stretched to the text and its button (Yojana's, user 2026-12-11, "make sure
      // the applied changes in this section is applied in all pages")
      more: 2,
      title: 'A month’s compilation beats a month of scrolling',
      photo: { src: '/assets/img/photos/why-4-study-material.webp', w: 1536, h: 1024, pos: '30% 50%', alt: 'UPSC study material, a marked answer sheet and a revision notebook on a desk' },
      body: [
        'Current affairs touches more than half the General Studies syllabus and appears in all three stages of the exam. Access to news is not the problem: every aspirant has more of it than they can read. The problem is that daily reading leaves nothing behind. You read six articles on a Monday, and by the next Monday you can name two of them.',
        'A monthly compilation fixes the unit of revision: one file, one sitting, one month of the syllabus, something you can re-read in an hour in March and again in April. It also filters the news that mattered for the exam from the news that only mattered that week.',
        'The Recitals goes a step further by changing the format. Most compilations hand you summaries and leave the conversion to exam form to you. This one arrives already converted: MCQs for Prelims, structured answers for Mains, dilemmas for Ethics, feature articles for the Essay paper, and several perspectives on each issue to carry into the interview.',
        'Over a year it compounds: twelve issues give you about 600 Prelims questions and 600 Mains answers on the year’s news. And it prevents the February panic. Aspirants who skip monthly consolidation face a 400-page compilation they have never opened; those who keep up spend February revising something familiar.',
      ],
      // no figures under this section, as Yojana and Kurukshetra (user 2026-12-11, Rayboy's call relayed: "Do same for all pages? Remove
      // for recitals"; its four were 50%+ / 1 hour / 12 files / 0 gaps)
    },
    related: {
      title: 'Read alongside The Recitals',
      lead: 'Four more free collections: the official framing of schemes, the rural examples Mains answers need, and two for the last weeks before each paper.',
      // the client artifact's four cards, Yojana first (user 2026-12-11, "yojana magazine also had 4 cards we missed one check any more
      // missing": The Recitals' artifact lists Yojana, Kurukshetra, Prelims Quick Revision and GS Mains Probable); four or more slide (`rail`)
      items: [
        { title: 'Yojana summary', tab: 'Monthly', desc: 'Month-by-month summaries of the government’s development magazine: the quickest route to the official framing of a scheme, which Mains answers are marked against.', action: 'See the summaries', href: '/upsc-study-materials/yojana-magazine-pdf', image: { src: '/assets/img/resources/yojana.webp', w: 559, h: 512 } },
        { title: 'Kurukshetra summary', tab: 'Monthly', desc: 'Rural development, agriculture and panchayats, summarised each month: the rural examples GS 2 and GS 3 answers need.', action: 'See the summaries', href: '/upsc-study-materials/kurukshetra-magazine-pdf', image: { src: '/assets/img/resources/kurukshetra.webp', w: 800, h: 666 } },
        { title: 'Prelims quick revision', tab: 'Before Prelims', desc: 'Condensed revision booklets for the last six weeks before Prelims, when you need compression, not fresh reading.', action: 'See the booklets', href: '/upsc-study-materials/prelims-quick-revision', image: { src: '/assets/img/resources/quick-revision.webp', w: 800, h: 716 } },
        { title: 'GS Mains probable', tab: 'Before Mains', desc: 'Probable Mains questions on the year’s themes, with structure hints, to test the notes you filed from each issue.', action: 'See the questions', href: '/upsc-study-materials/gs-mains-probable', image: { src: '/assets/img/resources/gs-mains-probable.webp', w: 779, h: 437 } },
      ],
    },
    faq: {
      title: 'Questions about The Recitals',
      // one line under the title, as the homepage FAQ's intro (user 2026-12-05, "the subheading needs work aligning with the heading")
      lead: 'What it covers, what it costs and where to start, answered.',
      items: [
        { q: 'Which monthly current affairs magazine is best for UPSC?', a: 'The one you will actually finish every month. A useful magazine has the news already turned into exam form, comes out on a fixed monthly rhythm, and is short enough to read in one sitting. Whichever you choose, read one magazine every month rather than three occasionally.' },
        { q: 'Whose current affairs magazine is best for UPSC?', a: 'Most institutes publish one, and the facts overlap. The difference is format. The Recitals is written by Vajiram & Ravi’s current affairs faculty as questions and answers, so each issue doubles as practice: Prelims MCQs with explanations, Mains answers with an “Extra Mile” block, and a GS Paper 4 case study.' },
        { q: 'Which monthly magazine should I read for UPSC?', a: 'For current affairs, one monthly compilation is enough. Alongside it, read the monthly Yojana and Kurukshetra summaries: they carry the government’s own framing of schemes and rural policy, which Mains examples draw on.' },
        { q: 'What are the benefits of reading a monthly current affairs magazine?', a: 'It saves time, gives exam-focused coverage, organises current affairs systematically and helps with answer writing. A monthly issue is one file you can re-read months later, instead of daily notes you never revisit.' },
        { q: 'Does the current affairs magazine cover all subjects?', a: 'Yes. Every issue covers Polity and Governance, Economy, International Relations, Environment and Ecology, Science and Technology, Social Issues, Geography, and History, Art and Culture, plus a GS Paper 4 case study.' },
        { q: 'Is The Recitals free? Do I have to sign in?', a: 'It is free, and there is no sign-in. Every issue on this page opens in your browser and downloads as a PDF without an account, an email address or a phone number.' },
        { q: 'Which issues should I read for the 2027 attempt?', a: 'For Prelims, the twelve issues covering the year before the paper, read again in the final six weeks. For Mains, go back about eighteen months, since Mains questions sit on longer-running themes.' },
        { q: 'Can I read an issue without downloading it?', a: 'Yes. Each issue opens in your browser’s PDF viewer, in a new tab. Save it from there if you want it offline.' },
      ],
    },
  },
  // The Yojana summaries (client artifact MqueF22NoSfuRvWg5XPKWC; user 2026-12-05, "show me … with this template"): its copy in the
  // template's sections, the official intro verbatim, issues and covers from the artifact (ALL 106 covers are DUMMY images for now: since user 2026-12-10, "i have added some coverpage dummy to use for the yojana … add those as covers", then "no need a proper matching like we did for kurukshetra", the design team's 15 AI-made covers with the Vajiram & Ravi logo, June 2025 to August 2026; those 15 months carry their own cover, every other month one of the 15 at random (seeded 20261210, never the same as the two before it or the card above it in the five-across grid), so most show another month's date and topic; they replaced the six covers of 2026-12-09; to put in a real cover, replace that month's webp, same name, 480x621; the page-1 renders of every PDF are kept outside the repo as the fallback)
  'yojana-magazine-pdf': {
    name: 'Yojana Magazine Summary',
    short: 'Yojana summary',
    unit: 'summary',
    covers: 'yojana',
    // a version on the cover URLs (user 2026-12-11, "the yojana staging link is not updated, I am seeing the older version"): /assets is
    // cached for 30 days (public/_headers), so a browser that saw the 2026-12-09 covers kept them under the same names; change it when
    // the covers are replaced again
    coversV: '20261210',
    meta: {
      title: 'Yojana Magazine Summary PDF for UPSC | Vajiram & Ravi IAS Institute',
      description: 'Download the Yojana Magazine Summary PDF for UPSC: every issue since September 2017, on government schemes, policies and socio-economic issues for Prelims and Mains. Free, with no sign-in.',
    },
    h1: ['', 'Yojana', ' Magazine'],
    lede: 'Monthly summary PDFs for UPSC: {n} since September 2017, free to read and download, with no sign-in.',
    intro: [
      'Yojana magazine, published by the Government of India, can be a valuable resource for UPSC preparation. It offers insights into various government policies, programs, and initiatives across different sectors, such as health, education, rural development, and more. Reading Yojana Magazine can provide you with a deeper understanding of the socio-economic issues and developmental aspects of the country, which are important for both the UPSC Prelims and Mains Examinations.',
      'Our highly experienced team summarises each issue of the Yojana Magazine to help students in revision. You can download the Magazine Summary through the links below.',
    ],
    strip: [['Summaries so far', '{n}'], ['A new summary', 'Every month'], ['To read and download', 'Free']],
    issues: YOJANA_ISSUES,
    // each card titled with its issue's topic over the month, and a typed search over both (user 2026-12-10; the archive had no
    // search from 2026-12-05, when every card was a month alone)
    // one line on phones (user 2026-12-10, "make the title to single line"); the hero lede already says "since September 2017"
    archive: { title: 'Every Yojana summary', lead: null, topics: true, search: true, sheet: 'compact' }, // the phone sheet: Sort first, then Shopee's month picker (user 2026-12-10, approved: "the filter and sort idea is approved")
    use: {
      title: 'Why should you read Yojana Magazine?',
      icons: ['pillars', 'pen', 'calendar', 'clipboard'], // the government's view, essays, monthly Mains coverage, schemes
      center: true, // the head centred (user 2026-12-11, "Why should you read Yojana Magazine? this one can be centre aligned, a special requirement")
      leadWidth: 'full', // the column's width (user 2026-12-10, "make this body copy full width")
      lead: 'The Yojana Magazine is known for government policies, schemes, social issues and initiatives across different government sectors like rural development, education and health. Reading it can help the candidates in multiple ways.',
      items: [
        ['Reason 01', 'The government’s own point of view', 'It presents the government’s point of view on issues and also provides data and analysis for the same: the framing Mains answers are usually marked against.'],
        ['Reason 02', 'Essay writing', 'Reading Yojana Magazine will help you in Essay writing, as these magazines analyse each topic through multiple perspectives by various people of diverse backgrounds.'],
        ['Reason 03', 'Mains coverage, month by month', 'Yojana is a monthly magazine and covers a good portion of the Mains Syllabus, especially for General Studies.'],
        ['Reason 04', 'Schemes and initiatives, at launch', 'You can also find information about recently launched government schemes, government initiatives and policy initiatives in the Yojana Magazine.'],
      ],
      budget: { label: 'The summary', full: true, text: 'Our team summarises each issue of the Yojana Magazine to help students in revision: each PDF on this page is one month’s issue, condensed. Read the summary to revise, and go to the full issue when a topic deserves the long version.' },
    },
    inside: {
      title: 'Kurukshetra vs Yojana Magazine',
      leadWidth: 'full', // as Kurukshetra's same section (user 2026-12-10)
      lead: 'Yojana and Kurukshetra are two distinct monthly magazines published by the Government of India, catering to different aspects of UPSC preparation.',
      // a table (user 2026-12-09, "this can be a table"): the official comparison, split into rows; [kind, name, icon] per column
      table: {
        caption: 'Yojana and Kurukshetra compared',
        cols: [['Policy and society', 'Yojana', 'pillars'], ['Rural India', 'Kurukshetra', 'sprout']],
        rows: [
          ['Focus', 'Socio-economic issues, government policies and development schemes', 'Rural development, agriculture and related sectors'],
          ['What it covers', 'Analyses, case studies and expert opinions on rural and urban development, healthcare, education, poverty alleviation and infrastructure', 'Agricultural practices, the rural economy, agro-industry and government initiatives aimed at rural betterment'],
          ['Most useful for', 'Understanding government policies and their implications for society', 'The agricultural and rural aspects of development'],
        ],
      },
      note: { label: 'Or both', full: true, text: 'Depending on the aspects of UPSC preparation you wish to emphasise, reading either or both gives you valuable insight into government policies and their impact on different sectors of the country. The Kurukshetra summaries are on their own page.', link: { text: 'Kurukshetra summaries', href: '/upsc-study-materials/kurukshetra-magazine-pdf' } }, // the artifact's link, as Kurukshetra's note has (content check 2026-12-11)
    },
    why: {
      title: 'The full issue is the source; the summary is the revision', more: 2, // the first two paragraphs and Read more, the photograph stretched level with the Read button (user 2026-12-10, "we can show the 2 paragraphs and add read more", then "if we increase the image height then we could align it with the read aug cta")
      // no figures under this section (user 2026-12-11, "remove the stats in the below": the artifact's three, added earlier the same day,
      // repeated the hero card's strip)
      photo: { src: '/assets/img/photos/why-4-study-material.webp', w: 1536, h: 1024, pos: '30% 50%', alt: 'UPSC study material, a marked answer sheet and a revision notebook on a desk' },
      body: [
        'Yojana is worth reading precisely because it is the government writing about its own work: the schemes, the reasoning behind them, and the data. But a full issue is a magazine-length read, and there is one every month, alongside everything else the syllabus demands.',
        'That is what the summary is for. Our team condenses each issue so the month’s policy material survives as one short PDF you can actually revisit, before Prelims, before Mains, or the evening before an interview. The archive goes back to September 2017, so a scheme you meet in a test series can be traced to the issue that introduced it.',
        'Use it the way the syllabus is actually asked: file what you take from each summary under its General Studies heading, not in a separate current-affairs pile. That is how a magazine becomes marks.',
      ],
    },
    related: {
      title: 'What to read alongside Yojana',
      // the client artifact's four cards (user 2026-12-11, "yojana magazine also had 4 cards we missed one": GS Mains Probable was
      // left out of the three-up grid); four or more slide (`rail`)
      lead: 'Four more free collections: exam-form current affairs, the rural counterpart to this magazine, and two for the last weeks before each paper.',
      items: [
        { title: 'The Recitals', tab: 'Monthly', desc: 'Vajiram & Ravi’s own monthly current affairs magazine, written as Prelims MCQs, Mains answers and a GS 4 case study.', action: 'See the issues', href: '/upsc-study-materials/monthly-current-affairs-magazine', image: { src: '/assets/img/resources/the-recitals.webp', w: 640, h: 520 } },
        { title: 'Kurukshetra summary', tab: 'Monthly', desc: 'Rural development, agriculture and panchayats, summarised each month: the rural examples GS 2 and GS 3 answers need.', action: 'See the summaries', href: '/upsc-study-materials/kurukshetra-magazine-pdf', image: { src: '/assets/img/resources/kurukshetra.webp', w: 800, h: 666 } },
        { title: 'Prelims quick revision', tab: 'Before Prelims', desc: 'Condensed revision booklets for the last six weeks before Prelims, when you need compression, not fresh reading.', action: 'See the booklets', href: '/upsc-study-materials/prelims-quick-revision', image: { src: '/assets/img/resources/quick-revision.webp', w: 800, h: 716 } },
        { title: 'GS Mains probable', tab: 'Before Mains', desc: 'Probable Mains questions on the year’s themes, with structure hints, to test the notes you take from each summary.', action: 'See the questions', href: '/upsc-study-materials/gs-mains-probable', image: { src: '/assets/img/resources/gs-mains-probable.webp', w: 779, h: 437 } },
      ],
    },
    faq: {
      title: 'Questions about Yojana',
      lead: 'What it is, what it costs and which issues are here, answered.',
      items: [
        { q: 'What is Yojana Magazine?', a: 'A monthly magazine published by the Government of India. It covers government policies, programmes and initiatives across sectors such as health, education and rural development, and offers insight into the socio-economic issues and developmental aspects of the country: material that serves both the UPSC Prelims and Mains examinations.' },
        { q: 'Is the Yojana Magazine Summary PDF free? Do I have to register?', a: 'It is free, and there is no sign-in. Every summary on this page opens in your browser and downloads as a PDF without an account, an email address or a phone number.' },
        { q: 'Why should UPSC aspirants read Yojana Magazine?', a: 'It presents the government’s point of view on issues, with data and analysis; its articles look at each topic from several perspectives, which helps Essay writing; as a monthly it covers a good part of the Mains syllabus, especially General Studies; and it carries newly launched schemes and policy initiatives.' },
        { q: 'Yojana or Kurukshetra: which one should I read?', a: 'They are two distinct monthly magazines from the Government of India. Yojana mainly covers socio-economic issues, government policies and development schemes; Kurukshetra focuses on rural development, agriculture and related sectors. Read either or both, depending on what you want to strengthen.' },
        { q: 'Which issues are available here?', a: 'Every monthly summary from September 2017 to the latest issue, prepared by the Vajiram & Ravi team. Pick a year above the covers to reach any month.' },
        { q: 'Can I read a summary without downloading it?', a: 'Yes. Each summary opens in your browser’s PDF viewer, in a new tab. Save it from there if you want it offline.' },
      ],
    },
  },
  // The Kurukshetra summaries (client artifact KbkZtg6RnBAZrxARTjLpch): as Yojana. Covers (user 2026-12-09, "we need cover for this pages
  // try to bring the first page of the pdf"): each summary's first page, as Yojana's, rendered from all 105 PDFs on 9 Dec 2026, 480x621
  // from the top (the page's header and title); every first page is the month's article, none an index or contents page (checked one by
  // one; the user: "not need to make those index or summary pages as cover page"). Until then every issue had the drawn cover.
  'kurukshetra-magazine-pdf': {
    name: 'Kurukshetra Magazine Summary',
    short: 'Kurukshetra summary',
    unit: 'summary',
    covers: 'kurukshetra',
    meta: {
      title: 'Kurukshetra Magazine Summary PDF for UPSC | Vajiram & Ravi IAS Institute',
      description: 'Download the Kurukshetra Magazine Summary PDF for UPSC: every issue since September 2017, on rural development, agriculture and Panchayati Raj for Prelims, Mains and the Interview. Free, with no sign-in.',
    },
    h1: ['', 'Kurukshetra', ' Magazine'],
    lede: 'Monthly summary PDFs for UPSC: {n} since September 2017, free to read and download, with no sign-in.',
    intro: [
      'Kurukshetra Magazine is a monthly magazine published by the Government of India. This magazine encompasses a wide range of government statistics, factual information, and policy dialogues related to rural development, enhancement of agricultural skills, the empowerment of Panchayati Raj institutions, socioeconomic matters, and more. The Kurukshetra Magazine content proves invaluable for adopting a multifaceted approach in crafting answers during the Mains examination. The inclusion of facts and data aids in the Prelims Examination as well. Furthermore, the comprehensive knowledge garnered from Kurukshetra enhances performance during the Interview stage.',
      'Our highly experienced team summarises each issue of the Kurukshetra Magazine to help students in its revision. You can download the Kurukshetra Magazine Summary PDF through the links below.',
    ],
    strip: [['Summaries so far', '{n}'], ['A new summary', 'Every month'], ['To read and download', 'Free']],
    issues: KURUKSHETRA_ISSUES,
    // as Yojana's (user 2026-12-10, "for Kurukshetra also we can do the same approach"): topic over month on each card, and the typed search
    // one line on phones, as Yojana's (user 2026-12-10)
    archive: { title: 'Every Kurukshetra summary', lead: null, topics: true, search: true, sheet: 'compact' }, // Yojana's phone sheet, Sort first, then the month picker (user 2026-12-11, "some updates are done in yojana magazine page")
    use: {
      title: 'Why should you read Kurukshetra Magazine?',
      icons: ['chart', 'pen', 'calendar', 'clipboard'], // data and reports, essays, monthly Mains coverage, schemes
      leadWidth: 'wide', // two lines at 1440 (user 2026-12-10, "make this 2 line"; three at the system's 62ch)
      lead: 'Kurukshetra Magazine, published by the Government of India, presents a set of data and reports on major social issues, and reading it helps the candidates in multiple ways.',
      items: [
        ['Reason 01', 'Data and reports on social issues', 'It presents data and reports on major social issues: government statistics and factual information you can carry straight into a Mains answer.'],
        ['Reason 02', 'Essay writing', 'Reading Kurukshetra will help you in Essay writing, as these magazines analyse each topic through multiple perspectives by various people of diverse backgrounds.'],
        ['Reason 03', 'Mains coverage, month by month', 'Kurukshetra is a monthly magazine and covers a good portion of the Mains Exam syllabus, especially for General Studies.'],
        ['Reason 04', 'Schemes and initiatives, at launch', 'You can also find information about recently launched government schemes, government initiatives and policy initiatives in the Kurukshetra Magazine.'],
      ],
      budget: { label: 'Famous for', full: true, text: 'Kurukshetra is known for its coverage of rural development: agriculture, the rural economy, social issues, government schemes, rural infrastructure, education and health, with in-depth analysis, case studies, success stories and policy discussions on the challenges and opportunities in rural India.' },
    },
    inside: {
      title: 'Yojana vs Kurukshetra Magazine',
      leadWidth: 'full', // the column's width (user 2026-12-10, "make it full width"): one line from about 1100px
      lead: 'Yojana and Kurukshetra are both monthly magazines published by the Government of India, focusing on different aspects of development.',
      // a table, as on the Yojana page (user 2026-12-09), this page's magazine first; the official comparison, split into rows
      table: {
        caption: 'Kurukshetra and Yojana compared',
        cols: [['Rural India', 'Kurukshetra', 'sprout'], ['Policy and society', 'Yojana', 'pillars']],
        rows: [
          ['Focus', 'Rural development, agriculture and allied sectors', 'Socio-economic issues, policies and development schemes'],
          ['What it covers', 'Agricultural practices, the rural economy and government schemes for rural development', 'Analysis and expert opinions on topics like healthcare, education and infrastructure'],
        ],
      },
      // "Yojana summaries" links to the Yojana page, as in the client artifact (user 2026-12-11, "Yes, add both")
      note: { label: 'Or both', full: true, text: 'Depending on the aspects of UPSC preparation you wish to emphasise, read either or both. The Yojana summaries are on their own page.', link: { text: 'Yojana summaries', href: '/upsc-study-materials/yojana-magazine-pdf' } },
    },
    why: {
      // two paragraphs, the rest behind Read more, the photo stretched to the text and its button (Yojana's, user 2026-12-11, "make sure
      // the applied changes in this section is applied in all pages")
      more: 2,
      title: 'The full issue is the source; the summary is the revision',
      // no figures under this section, as Yojana (user 2026-12-11, "remove the stats in the below", "Kurukshetra too": they repeated the
      // hero card's strip)
      photo: { src: '/assets/img/photos/why-4-study-material.webp', w: 1536, h: 1024, pos: '30% 50%', alt: 'UPSC study material, a marked answer sheet and a revision notebook on a desk' },
      body: [
        'Kurukshetra is worth reading precisely because it is the government writing about its own rural programmes: the statistics, the schemes, and the policy dialogues behind them. But a full issue is a magazine-length read, and there is one every month, alongside everything else the syllabus demands.',
        'That is what the summary is for. Our team condenses each issue so the month’s rural-development material survives as one short PDF you can actually revisit, before Prelims, before Mains, or the evening before an interview. The archive goes back to September 2017, so a scheme you meet in a test series can be traced to the issue that introduced it.',
        'Use it the way the syllabus is actually asked: file what you take from each summary under its General Studies heading, the rural economy notes under GS 3 and the Panchayati Raj material under GS 2, not in a separate current-affairs pile.',
      ],
    },
    related: {
      title: 'What to read alongside Kurukshetra',
      // the artifact's four cards, Yojana first (user 2026-12-11, "Yes, add both"; it waited for a resource image: the current affairs
      // page's yojana.webp); its lead and the Yojana line follow the artifact ("Four other free collections …", "Month-by-month
      // summaries of the government's development magazine." and its line on the official framing of a scheme)
      lead: 'Four more free collections: exam-form current affairs, the policy counterpart to this magazine, and two for the last weeks before each paper.',
      items: [
        { title: 'Yojana summary', tab: 'Monthly', desc: 'Month-by-month summaries of the government’s development magazine: the quickest route to the official framing of a scheme, which Mains answers are marked against.', action: 'See the summaries', href: '/upsc-study-materials/yojana-magazine-pdf', image: { src: '/assets/img/resources/yojana.webp', w: 559, h: 512 } },
        { title: 'The Recitals', tab: 'Monthly', desc: 'Vajiram & Ravi’s own monthly current affairs magazine, written as Prelims MCQs, Mains answers and a GS 4 case study.', action: 'See the issues', href: '/upsc-study-materials/monthly-current-affairs-magazine', image: { src: '/assets/img/resources/the-recitals.webp', w: 640, h: 520 } },
        { title: 'Prelims quick revision', tab: 'Before Prelims', desc: 'Condensed revision booklets for the last six weeks before Prelims, when you need compression, not fresh reading.', action: 'See the booklets', href: '/upsc-study-materials/prelims-quick-revision', image: { src: '/assets/img/resources/quick-revision.webp', w: 800, h: 716 } },
        { title: 'GS Mains probable', tab: 'Before Mains', desc: 'Probable Mains questions on the year’s themes, with structure hints, to test the notes you take from each summary.', action: 'See the questions', href: '/upsc-study-materials/gs-mains-probable', image: { src: '/assets/img/resources/gs-mains-probable.webp', w: 779, h: 437 } },
      ],
    },
    faq: {
      title: 'Questions about Kurukshetra',
      lead: 'What it is, what it costs and which issues are here, answered.',
      items: [
        { q: 'What is Kurukshetra Magazine?', a: 'A monthly magazine published by the Government of India. It carries government statistics, factual information and policy dialogues on rural development, agricultural skills, the empowerment of Panchayati Raj institutions, socio-economic matters and more.' },
        { q: 'What is Kurukshetra Magazine famous for?', a: 'Its coverage of rural development: agriculture, the rural economy, social issues, government schemes and programmes, rural infrastructure, education and health, with in-depth analysis, case studies, success stories and policy discussions.' },
        { q: 'Is the Kurukshetra Summary PDF free? Do I have to register?', a: 'It is free, and there is no sign-in. Every summary on this page opens in your browser and downloads as a PDF without an account, an email address or a phone number.' },
        { q: 'How does Kurukshetra help in the UPSC exam?', a: 'Its content helps you take a multifaceted approach to Mains answers; its facts and data help in Prelims; and the knowledge it builds helps at the Interview. Its multi-perspective articles also help Essay writing.' },
        { q: 'Yojana or Kurukshetra: which one should I read?', a: 'Yojana covers socio-economic issues, policies and development schemes; Kurukshetra centres on rural development, agriculture and allied sectors. Read either or both, depending on what you want to strengthen.' },
        { q: 'Which issues are available here?', a: 'Every monthly summary from September 2017 to the latest issue, prepared by the Vajiram & Ravi team. Pick a year above the covers to reach any month.' },
      ],
    },
  },
  // GS Mains Probable (user 2026-12-07; the Google Doc's section 13, "PDF library pages … can reuse the magazine-page layout"): a
  // yearly booklet in two parts (one in 2021), so `edition: true` (magazineView): the hero has no Read (its parts are the archive's first cards),
  // the archive is the cards alone (11 booklets need no filter bar), in the magazines' grid. No client artifact:
  // the copy is the official page's (gs-mains-probable/, read 7 Dec 2026), verbatim, and the template's How to use and FAQs are off
  // the page (no official copy for them). Covers from the user (7 Dec 2026).
  'gs-mains-probable': {
    name: 'GS Mains Probable',
    unit: 'booklet',
    edition: true,
    covers: 'mains-probable',
    a4: true, // the booklets are A4 (the covers' 480:679), the magazines 480:621
    meta: {
      title: 'GS Mains Probable | Vajiram & Ravi IAS Institute',
      // the official page's own description, verbatim
      description: 'Boost your UPSC Mains exam preparation with the GS Mains Probable to effectively prepare the current affairs for GS Papers 1, 2, and 3.',
    },
    h1: ['GS Mains Probable', '', ''], // all ink: the accent is the whole title here (user 2026-12-10, "make this black")
    // only the official page's information (user 2026-12-08, "don't use any extra info, only use the info from" the official page): no lede,
    // no figures strip, no Read alongside; What's inside is its Volume 1 / Volume 2, verbatim (Volume 2's "2023" left out: it is a past
    // year, reported); the labels read from the file names (2026 edition, 2026 Part 1, Download) stay
    tag: 'Latest edition',
    // the official page's order (user 2026-12-11, "contents are section are miss matching follow this exact section heading and content
    // order", vajiramandravi.com/upsc-study-materials/gs-mains-probable/ read the same day): its four opening paragraphs under the h1
    // (here the hero card's intro, Read more after two lines), then "UPSC Mains Exam Current Affairs Compilation" (why), then "GS Mains
    // Probable" with Volume 1 / Volume 2 and the closing paragraph (inside), then the booklets (the archive, last). All verbatim.
    order: ['why', 'inside', 'issues'],
    // with the official paragraphs' links (our own pages where the site has them, else the official page, in a new tab)
    intro: [
      'The UPSC Mains Exam is a demanding one, and current affairs is one of the most important subjects. The exam covers a wide range of topics, from politics and economics to science and technology. In order to do well in the exam, it is important to be well-versed in current affairs.',
      { links: [{ text: 'UPSC Current Affairs Magazine', href: '/upsc-study-materials/monthly-current-affairs-magazine' }, { text: 'daily Newspaper Analysis videos', href: '/upsc-study-materials/analyst-newspaper-analysis' }], text: 'There are a number of ways to stay up-to-date on UPSC Mains Current Affairs. You can read newspapers and magazines, watch news channels, and refer to a UPSC Current Affairs Magazine. You can also refer to daily Newspaper Analysis videos for staying updated on the daily current affairs.' },
      'It is also important to be able to analyse current events critically. You should be able to identify the key issues and understand the different perspectives on these issues. You should also be able to form your own opinions on current events.',
      { link: { text: 'UPSC Mains', href: 'https://vajiramandravi.com/upsc-exam/upsc-mains/' }, text: 'Current Affairs is an important part of the UPSC Mains exam. By staying up-to-date on Mains current affairs and being able to analyse them critically, you can improve your chances of success in the exam.' },
    ],
    issues: MAINS_PROBABLE_EDITIONS,
      // the hero card's figures column, as on the other magazines (user 2026-12-11, "all other pages have this right side stats … why the pattern
      // is not followed"): counts from the data and the official page's free downloads, no new claims
      strip: [['Booklets so far', '{n}'], ['A new edition', 'Every year'], ['To read and download', 'Free']],
    archive: { title: 'Every edition since 2021', lead: null },
    inside: {
      title: 'GS Mains Probable',
      // the official section's paragraphs before its volumes, all of them (user 2026-12-11: "Encouraged by its success …" is back, its
      // past exam year as the official page has it; it was left out from 2026-12-07)
      lead: [
        'While preparing this GS Mains Probable, our focus is on both comprehensive coverage as well as in-depth analysis from the Main Exam point of view. The best part of this booklet is that it is comprehensive yet concise. Thus, it is a very easy-to-read booklet with the sole purpose of helping aspirants brush up on their UPSC Mains Exam knowledge in a limited time.',
        'Overall, it is a one-stop solution for sure shot success!',
        'Fulfilling its commitment, Vajiram & Ravi GS Mains Probable stood the test of UPSC as many questions were asked from among the topics dealt with in GS Mains Probable booklets, helping aspirants in their endeavour to achieve the remarkable feat of marks in their Mains Examination.',
        'Encouraged by its success, we have planned to bring two volumes of GS Mains Probable for Main Exam 2023 as well.',
      ],
      icons: ['books', 'calendar'],
      divide: true, // a line between the two volumes (user 2026-12-11, "add a separation line in centre")
      // the official page's Volume 1 / Volume 2, verbatim with their links (Volume 2's "2023" back, 2026-12-11)
      items: [
        ['Volume 1', { link: { text: 'UPSC syllabus', href: '/upsc-syllabus' }, text: 'This will cover many of the static topics (as mentioned in the UPSC syllabus) plus those topics from previous year’s editions that are still relevant for the exam and have a high chance of being asked this year.' }],
        ['Volume 2', { link: { text: 'current affairs', href: 'https://vajiramandravi.com/current-affairs/' }, text: 'This volume exclusively focuses on current affairs that have been in the news in the year 2023.' }],
      ],
      // the section's closing paragraph, verbatim (it was not on the page before 2026-12-11)
      note: { text: 'With more enrichment being added to Mains Probable this year, we hope that it will certainly be even more helpful in giving a flight to your preparation and thrust to your ranks!' },
    },
    // "UPSC Mains Exam Current Affairs Compilation": the official section's one paragraph, verbatim, beside the photograph
    why: {
      title: 'UPSC Mains Exam Current Affairs\u00a0Compilation', // the last two words kept together: at 320 "Compilation" sat alone
      photo: { src: '/assets/img/photos/why-4-study-material.webp', w: 1536, h: 1024, pos: '30% 50%', alt: 'UPSC study material, a marked answer sheet and a revision notebook on a desk' },
      // its link as on the official page ("UPSC previous year Mains paper", to this site's own previous year papers page)
      body: [
        { link: { text: 'UPSC previous year Mains paper', href: '/upsc-previous-year-papers' }, text: 'GS Mains Probable is a concise current affairs booklet dedicated to GS Mains preparation. It contains an analysis of smartly selected current topics that have a good probability of being asked in the Mains Exam. The booklet is specifically designed on the lines of UPSC previous year Mains paper. It contains details of relevant news, analysis of important issues, articles, editorials, the gist of popular Sansad TV debates, PIB coverage, Kurukshetra, Yojana magazine, and much more. To ease out preparation, it is arranged section-wise namely: GS1, GS2, GS 3.' },
      ],
      // no browse link: the band has no actions for an edition (user 2026-12-08, "remove this cta")
    },

  },
  // The Economic Survey (user 2026-12-08, "also start designing this page", then "load the new designs … in localhost"):
  // vajiramandravi.com/upsc-study-materials/economic-survey/, read 8 Dec 2026; only its information, verbatim (the "by Vajiram & Ravi"
  // and 01-10-2025 11:00 AM lines left out; the two "Also Check" links are back since 2026-12-11). A yearly document, so `edition: true` (the cover cards,
  // no Read or Share), keyed by the year it ends; the 5th field is the label (the official list's "Economic Survey 2023 - 2024",
  // written as the page's own "2023-24"). Three PDFs need no filter bar (`archive.plain`). The hero's download is the official
  // "ECONOMIC SURVEY 2023-24 PDF" link (`download`), a different file from the archive's 2023-24. Sizes in MB from the files (8 Dec 2026)
  'economic-survey': {
    name: 'Economic Survey',
    unit: 'booklet',
    edition: true,
    covers: 'economic-survey',
    // the official covers (user 2026-12-11, "Yes, both": the 8 Dec note "no cover images on the official page" was wrong), 480x679 from
    // the official cover files (2023-24 webp 904x1280, 2022-23 jpg 376x529, slightly enlarged, 2021-22 png 1655x2339), top-cropped to A4
    // the designed cover (magazine-cover.jsx SeriesCover; user 2026-12-09, 'try to add a cover page design'): the name on the brown,
    // the survey's years large on the cream
    coverArt: { foot: 'PDF' },
    a4: true,
    meta: {
      title: 'Economic Survey 2024, Highlights, Summary, PDF Download',
      description: 'Economic Survey of India is an annual report on the country\'s economic performance, trends, and policy recommendations. Download Economic Survey UPSC notes PDF.',
    },
    h1: ['', 'Economic Survey', ' 2024'],
    tag: 'Released 22 July 2024',
    heading: 'Economic Survey 2023-24',
    // the official intro, then its h2 "Economic Survey 2024" over the next two paragraphs, as the official page has them (user 2026-12-11:
    // the content-parity check found the heading dropped, its paragraphs read as the intro behind Read more), then its download link
    introHead: 2,
    introHeading: 'Economic Survey 2024',
    intro: [
      'Economic Survey 2023-24 has been released on 22nd July 2024. Every year, the Ministry of Finance publishes a report called the Economic Survey of India. This report usually comes out a day before the Union Budget is presented in the Parliament. The Economics Division of the Department of Economic Affairs creates this report with guidance from the Chief Economic Advisor. It looks back at what happened in the Indian economy during the last 12 months and also gives an idea of how the economy will do in the current year. The economic survey report also gives a snapshot of the current condition of the Indian economy. This includes information about things like the size of the economy (GDP), inflation, jobs, and trade.',
      'The first time this Economic Survey was made in India was during 1950-51. Back then, it used to be presented along with the Union Budget. But from 1964 onwards, it has been presented separately, not at the same time as the Budget.',
      'The Economic Survey of the Financial Year 2023-24 was presented by the Union Finance Minister, Nirmala Sitaraman, on 22nd July 2024, right after the President’s Address. The Survey provided a comprehensive overview of the Indian economy\'s performance, prospects, challenges, and policy recommendations in the Previous Year.',
      'According to the Economic Survey 2023-24, inflationary pressures, driven by global issues, supply chain disruptions, and unpredictable monsoons, have been effectively managed through strategic administrative and monetary policies. Consequently, retail inflation, which averaged 6.7% in FY23, decreased to 5.4% in FY24. The report further noted that the government\'s timely policy interventions, combined with the Reserve Bank of India’s measures to ensure price stability, successfully kept retail inflation at 5.4% in FY24, marking the lowest level since the pandemic.',
    ],
    download: { pdf: 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/economic_survey_2024_4c79c6f31b.pdf', mb: 0.4, label: 'Economic Survey 2023-24' },
    issues: [
      ['2024', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Economic_Survey_23_24_Budget_24_25_691c89b8c7_c40f02b97a.pdf', 47.8, null, 'Economic Survey 2023-24'],
      ['2023', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Highlights_of_Eco_Survey_2022_23_14_02_099c41198f.pdf', 6.4, null, 'Economic Survey 2022-23'],
      ['2022', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/economic_survey_2021_22_vajiram_and_ravi_10c34a554f.pdf', 5.3, null, 'Economic Survey 2021-22'],
    ],
    // a Year filter (the survey's years, 2023-24 to 2021-22) and Sort, no month (user 2026-12-09, 'the filter is missing')
      // the hero card's figures column, as on the other magazines (user 2026-12-11, "all other pages have this right side stats … why the pattern
      // is not followed"): counts from the data and the official page's free downloads, no new claims
      strip: [['Surveys so far', '{n}'], ['A new survey', 'Every year'], ['To read and download', 'Free']],
    archive: { title: 'Economic Survey PDFs', lead: null, filter: 'year' },
    insideFirst: true, // the official order: the highlights, then the importance, then the videos
    inside: {
      title: 'Economic Survey 2023‑24 Key Highlights', // a non-breaking hyphen: the year never splits at the line end
      lead: 'Here are the Major highlights from the Economic Survey 2023-24.',
      icons: ['flag', 'scales', 'layers', 'pillars', 'target', 'calendar', 'sprout', 'bridge', 'bolt', 'chart'],
      items: [
        ['Resilient Economy', 'The Indian economy grew over 7% for the third consecutive year, driven by stable consumption and improving investment demand.'],
        ['Improved Current Account Deficit', 'India\'s CAD improved to 0.7% of GDP in FY24, down from 2.0% in FY23.'],
        ['Robust Forex Reserves', 'At the end of March 2024, India\'s forex reserves could cover more than 10 months of projected imports and 98% of external debt.'],
        ['Stable Banking Sector', 'The banking sector showcased stellar performance with double-digit credit growth, low NPAs, and improved asset quality.'],
        ['Core Inflation Falls', 'Retail inflation was maintained at 5.4%, the lowest since the pandemic, due to effective policy interventions and RBI measures.'],
        ['Positive Short-Term Inflation Outlook', 'Inflation is expected to decline to 4.5% in FY25 and 4.1% in FY26, assuming normal monsoon and no external shocks.'],
        ['Growth Strategy for New India', 'The focus will be on bottom-up reforms, job and skill creation, MSME development, green transition, and addressing inequality.'],
        ['FDI Inflows Slow', 'Net FDI inflows declined from $42 billion in FY23 to $26.5 billion in FY24, with gross FDI inflows moderating slightly.'],
        ['Growing Energy Needs', 'India\'s energy needs are projected to grow 2 to 2.5 times by 2047, with significant progress in renewable energy and emissions reduction.'],
        ['Sectoral Performance', 'Agriculture grew at 4.18% annually over the past five years, industry grew at 9.5% in FY24, and the services sector contributed 55% to the economy in FY24.'],
      ],
      // the official "Also Check" line under the highlights (user 2026-12-11, "you missed the also check"; left out on 8 Dec), its link to the official page
      note: { label: 'Also Check', sep: ':', full: true, text: 'Union Budget 2024', link: { text: 'Union Budget 2024', href: 'https://vajiramandravi.com/upsc-exam/union-budget-2024/' } },
    },
    // the three stages, as the official list has them (no caps label: the stage is the title). The course page's Why cards, three
    // across, as Yojana and Kurukshetra's reasons (user 2026-12-10, "the changes must be also reflected here"; it was the course
    // timeline box, `steps`, from 2026-12-09): Prelims a question sheet, Mains the pen, the Personality Test people
    use: {
      title: 'Economic Survey 2024 Importance',
      icons: ['mcq', 'pen', 'people'],
      lead: [
        'The Economic Survey brings attention to the economic patterns of the country and simplifies the comprehension of how funds are gathered and distributed in the Union Budget. Within the survey, there\'s an examination of patterns in things like infrastructure, jobs, money availability, prices, imports, exports, foreign money reserves, and other vital economic measures that have an impact on the budget.',
        'The Economic Survey holds significance across different stages of the UPSC Civil Services Exam: Prelims, Mains, and Interview.',
      ],
      items: [
        ['', 'Prelims', 'In the Prelims test, the Economic Survey content is directly asked. Roughly half of the 15-20 economics-related questions in the UPSC Prelims Test pertain to information from the Economic Survey of India.', { text: 'UPSC Prelims', href: 'https://vajiramandravi.com/upsc-exam/upsc-prelims/' }], // the official inline links (user 2026-12-11)
        ['', 'Mains', 'For the Mains exam, including the General Studies (GS) Papers covering topics like Polity, Society and Social Issues, and Economic Development, as well as the Essay Paper, incorporating data, facts, figures, and statistics from the Economic Survey can enhance scores. Responses can also integrate analysed issues and recommended reforms. For those with Economics as their optional subject, this information is especially valuable for Paper I.', { text: 'Mains exam', href: 'https://vajiramandravi.com/upsc-exam/upsc-mains/' }],
        ['', 'Personality Test', 'During the Personality Test, candidates can draw upon data and analysis from the Economic Survey 2023 when addressing interview questions.'],
      ],
      // the official "Also Check" line under the stages (user 2026-12-11), as under the highlights
      budget: { label: 'Also Check', sep: ':', full: true, text: 'Economic Survey 2024 Key Highlights', link: { text: 'Economic Survey 2024 Key Highlights', href: 'https://vajiramandravi.com/current-affairs/economic-survey-2024-highlights-and-insights-for-indias-economy/' } },
    },
    // the official Videos section in the template's photograph-and-story layout, its playlist link as the action
    why: {
      title: 'Economic Survey 2024 Videos',
      photo: { src: '/assets/img/photos/why-6-classroom-online.webp', w: 1536, h: 1024, pos: '50% 40%', alt: 'A Vajiram & Ravi classroom with the lecture streaming live to online students' },
      body: [
        'Recognising the significance of the Economic Survey Document, we at Vajiram comprehend the value and have meticulously shaped the content, crafting concise videos from it.',
        'Each video encompasses:',
      ],
      points: [
        'Pertinent subject matter from the UPSC perspective.',
        'Incorporation of flowcharts and diagrams to enhance comprehension and illustrate connections between subjects.',
        'An introductory overview of fundamental economic concepts before delving into the specific Economic Survey content related to that subject.',
        'Exploration of Main exam-focused questions linked to the pertinent Economic Survey topics.',
        'Each session culminates in Multiple Choice Questions (MCQs) accompanied by explained answers, offering aspirants an insight into the type of questions UPSC could present on that topic.',
      ],
      closing: 'Through our videos and interactive sessions in the Economic Survey Series, Vajiram & Ravi is committed to aiding your preparation. The lecture series for the Economic Survey 2024, along with its concise summary, will be accessible soon on the official Vajiram & Ravi YouTube channel.',
      watch: { href: 'https://youtube.com/playlist?list=PLQG-bVtyB9_a3sR0PHoQqa87bPjxb7YmN', label: 'Watch on YouTube', title: 'Vajiram & Ravi Economic Survey Youtube Playlist',
        // the official page's embedded video (read 9 Dec 2026), in the photograph's place (user 2026-12-09, 'youtube embedded video is missing')
        video: 'esqFIIdFOXQ', videoTitle: 'Smart Current Affairs Presents Live Economic Survey 2023-24 by Jayant Parikshit' },
    },
    faq: {
      title: 'Economic Survey 2024 FAQs',
      lead: null,
      items: [
        { q: 'Who publishes the Economic Survey of India?', a: 'The Economic Survey report is crafted by the Economics Division of the Department of Economic Affairs under the guidance of the Chief Economic Advisor.' },
        { q: 'Which organisation conducts the Economic Survey in India?', a: 'The Economic Survey 2023 has been compiled by the Economics Division of the Department of Economic Affairs, led by Dr V. Anantha Nageswaran, who is the Chief Economic Advisor.' },
        { q: 'When is the Economic Survey Report released?', a: 'The Economic Survey Report 2024 has been released on 22nd July 2024.' },
      ],
    },
  },
  // The Analyst (user 2026-12-08, "start designing this page … with same template of the PDF library pages: GS Mains Probable"):
  // vajiramandravi.com/upsc-study-materials/analyst-newspaper-analysis/, read 8 Dec 2026. A daily video with a handout, no PDFs on the
  // official page, so no `issues` and no archive: the hero card's cover column is a drawn cover for the series (`watch.poster`) and its
  // one action opens the official YouTube playlist. Only the official page's information, verbatim (the 17-09-2025 date line dropped):
  // the intro in the hero card, the benefits in the Why layout (lead, the four points as a diamond list, the conclusion)
  'analyst-newspaper-analysis': {
    name: 'The Analyst',
    meta: {
      // the official page's title and description, verbatim
      title: 'Daily Newspaper Analysis for UPSC - The Analyst',
      description: 'Watch the latest current affairs videos here for the UPSC exam preparation. Go through the daily newspaper analysis for UPSC done by the experts of Vajiram and Ravi here.',
    },
    h1: ['', 'The Analyst', ' - Newspaper Analysis'],
    // the caps label over the card's title: what each day brings, from the official intro ("Along with each Current Affairs Video, a
    // handout is provided"); the series' name would repeat the h1
    tag: false, // no caps label (user 2026-12-11, "Video and handout maybe this is no needed"; it was ours, from the official intro)
    // the official heading over the video link, word for word (user 2026-12-11, "do we have a mismatch": it read "Daily Newspaper Analysis
    // Video", put together from the intro's first words)
    // the card's title (user 2026-12-11, "maybe adding a matching heading for the top … text is good"): the first paragraph's own words,
    // "The Analyst - Daily Newspaper Analysis Video is an essential resource …" (the official page has no heading there; no new copy)
    heading: 'Daily Newspaper Analysis Video',
    // the official order (user 2026-12-11, "check this page also", after "follow this exact section heading and content order"): the first
    // two paragraphs under the h1, then this heading over the third; the card shows them in that order (introHead), no Read more
    introHead: 2,
    introHeading: 'Daily Current Affairs Video', // the official heading, inside the card over its paragraph
    introLines: 5,
    intro: [
      'The Analyst - Daily Newspaper Analysis Video is an essential resource for staying updated and informed about the latest current affairs for the UPSC Civil Services Examination. It offers the aspirants a detailed and comprehensive analysis of the most important news and events from The Hindu and Indian Express Newspapers.',
      'Along with each Current Affairs Video, a handout is provided that summarises the News discussed in the Daily News Analysis Video. Each News item is carefully highlighted and bulletised to facilitate easy reading and research. In some cases, relevant infographics and diagrams are also provided to enhance the understanding of the news items.',
      'Current Affairs Videos play a pivotal role in exam preparation in this digital age, where information is readily accessible with just a click. The Analyst - Daily Newspaper Analysis will help the aspirants enhance their knowledge, skills and confidence in dealing with Current Affairs and make them better analysts of the world around them.',
    ],
    // the official "Daily Current Affairs Video" link (the playlist); the button label is the template's
    watch: {
      href: 'https://www.youtube.com/playlist?list=PLQG-bVtyB9_ZvNhsoKlwHA1My0piHhlyf',
      title: 'Daily Current Affairs Video',
      label: 'Watch on YouTube',
      // the official page's embedded video (HW4nfQzYuPc, read 8 Dec 2026) in the hero's cover place (user 2026-12-08, "use an embedded
      // yt video instead of the daily video"; it was a drawn cover, `poster`, still supported for a series without a video)
      video: 'HW4nfQzYuPc',
      videoTitle: 'The Analyst, daily newspaper analysis',
    },
    // the official page's month / year picker over its daily handouts (user 2026-12-08, 'the filters is missing'; 'maybe i am wrong
    // there are some pdf'), as the magazines' archive: the shared FilterBar with Year and Month over drawn covers. Read from the official
    // page's own picker, 8 Dec 2026, every month 2022 to 2026: handouts only for 31 Oct to 28 Dec 2023 (57; no 12 and 13 Nov); sizes from
    // the CDN. The official 23 Dec card opens a file named 24_12_2023 (kept as the official page has it). Newest first, [YYYY-MM-DD, pdf, mb]
    drawn: true,
    // the designed cover (user 2026-12-09, 'try to add a better cover for pdf'): the series on the brown with the official
    // 'Daily Newspaper Analysis', the day large on the cream
    coverArt: { kicker: 'Daily Newspaper Analysis', foot: 'Handout' },
    unit: 'handout',
    issues: [
      ['2023-12-28', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_28_12_2023_1_04f54d1d1a.pdf', 1.1],
      ['2023-12-27', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_27_12_2023_1_b84a9ac235.pdf', 1.0],
      ['2023-12-26', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_26_12_2023_c375605e33.pdf', 2.0],
      ['2023-12-25', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_25_12_2023_0c3481f3c2.pdf', 0.7],
      ['2023-12-24', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Analyst_Handout_24_12_2023_7f3a6afee9.pdf', 0.6],
      ['2023-12-23', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Analyst_Handout_24_12_2023_3d00adbad3.pdf', 0.6],
      ['2023-12-22', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_22_12_2023_dc7cc835c7.pdf', 0.7],
      ['2023-12-21', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Analyst_Handout_21_12_2023_cd6d1eca6b.pdf', 0.7],
      ['2023-12-20', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_20_12_2023_8b9a061e64.pdf', 1.2],
      ['2023-12-19', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_19_12_2023_0e4183a4cc.pdf', 1.4],
      ['2023-12-18', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_18_12_2023_2e28279263.pdf', 1.3],
      ['2023-12-17', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_17_12_2023_d7d2e86d3f.pdf', 0.9],
      ['2023-12-16', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_16_12_2023_fdd7143d13.pdf', 1.3],
      ['2023-12-15', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_15_12_2023_33bca80e08.pdf', 0.9],
      ['2023-12-14', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_14_12_2023_9e09d21568.pdf', 1.1],
      ['2023-12-13', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_13_12_2023_75d31c8664.pdf', 1.0],
      ['2023-12-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_12_12_2023_effbb7f8d3.pdf', 0.9],
      ['2023-12-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_11_12_2023_4fed3d264d.pdf', 1.3],
      ['2023-12-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_10_12_2023_c23247c14c.pdf', 1.6],
      ['2023-12-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_09_12_2023_916e69e6ad.pdf', 0.7],
      ['2023-12-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_08_12_2023_879717cd80.pdf', 1.1],
      ['2023-12-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_07_12_2023_2483f10871.pdf', 2.0],
      ['2023-12-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_06_12_2023_5011858bb0.pdf', 1.1],
      ['2023-12-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_05_12_2023_44c176ac70.pdf', 1.4],
      ['2023-12-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_04_12_2023_bdace08a1f.pdf', 0.7],
      ['2023-12-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_03_12_2023_3886fe34ad.pdf', 1.9],
      ['2023-12-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_02_12_2023_a38e45e0b4.pdf', 0.9],
      ['2023-12-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_01_12_2023_7eca873832.pdf', 2.1],
      ['2023-11-30', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_30_11_2023_5e0dd9983d.pdf', 1.2],
      ['2023-11-29', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_29_11_2023_8e1109079f.pdf', 0.8],
      ['2023-11-28', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_28_11_2023_09ee0e83fd.pdf', 1.4],
      ['2023-11-27', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_27_11_2023_dfb7a9d04b.pdf', 1.0],
      ['2023-11-26', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_26_11_2023_ce1592ddc8.pdf', 0.9],
      ['2023-11-25', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_25_11_2023_8f1bbabfd7.pdf', 1.7],
      ['2023-11-24', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_24_11_2023_e725325491.pdf', 1.2],
      ['2023-11-23', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_23_11_2023_b1fd3054fc.pdf', 0.7],
      ['2023-11-22', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_22_11_2023_92b7a7e71c.pdf', 0.8],
      ['2023-11-21', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_21_11_2023_1_7b5bc0eb74.pdf', 0.7],
      ['2023-11-20', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_20_11_2023_6be38f54cd.pdf', 0.9],
      ['2023-11-19', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_19_11_2023_d09e38492b.pdf', 1.4],
      ['2023-11-18', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_18_11_2023_0b8604ec7d.pdf', 1.1],
      ['2023-11-17', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_17_11_2023_bd6718e18c.pdf', 1.0],
      ['2023-11-16', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_16_11_2023_8e478c6981.pdf', 0.7],
      ['2023-11-15', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_15_11_2023_14620a5a22.pdf', 1.1],
      ['2023-11-14', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_14_11_2023_b0eec27990.pdf', 1.1],
      ['2023-11-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_11_11_2023_f146c5486a.pdf', 1.3],
      ['2023-11-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_10_11_2023_51cce721f2.pdf', 1.1],
      ['2023-11-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_9_11_2023_3ab3c707c9.pdf', 0.8],
      ['2023-11-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_8_11_2023_7ee01d5a8d.pdf', 1.1],
      ['2023-11-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_07_11_2023_2f84220f44.pdf', 0.8],
      ['2023-11-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_06_11_2023_59659b90c8.pdf', 1.3],
      ['2023-11-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_5_11_2023_e5da6959cc.pdf', 1.9],
      ['2023-11-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_4_11_2023_6f976e4bb4.pdf', 0.9],
      ['2023-11-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_3_11_2023_73a9a40d0c.pdf', 1.2],
      ['2023-11-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_2_11_2023_d9fed7eb8e.pdf', 0.9],
      ['2023-11-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Analyst_Handout_1_11_2023_fbe0fe8e79.pdf', 1.0],
      ['2023-10-31', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Oct_31_625c62d140.pdf', 0.7],
    ],
    archive: { title: 'Daily handouts', lead: null },
    // the benefits as the course page's Why cards, as Yojana and Kurukshetra's reasons (user 2026-12-10, "the changes must be also
    // reflected here"; they were a diamond list beside a photograph, the Why layout): the official lead, the four points verbatim, each
    // titled with its own words (no new copy), the conclusion under the cards
    use: {
      title: 'Benefits of Daily Newspaper Analysis for UPSC Preparation',
      lead: 'The Analyst’s Daily Newspaper Analysis handouts serve as a valuable resource for maintaining awareness and staying abreast with the most recent news and global events on a daily basis. The following are the primary advantages of viewing a daily current affairs video:',
      icons: ['clock', 'layers', 'article', 'calendar'],
      items: [
        ['', 'A succinct and precise overview', 'Current affairs Handouts offer a succinct and precise overview of significant news, thereby saving time that would otherwise be spent reading extensive articles or newspapers.'],
        ['', 'A broad spectrum of subjects', 'These handouts encompass a broad spectrum of subjects, such as politics, economy, international relations, technology, sports, among others. This ensures that you acquire a comprehensive understanding of contemporary events.'],
        ['', 'Visually appealing', 'The information is presented in a visually appealing manner in these handouts, simplifying the comprehension and retention of complex issues.'],
        ['', 'Continually updated', 'Even if you miss reading the newspaper for a day, daily current affairs notes will keep you continually updated with the latest developments.'],
      ],
      closing: 'In conclusion, watching The Analyst’s Daily Newspaper Analysis Video and referring the handouts for note-making is an efficient and effective method to stay informed, educated, and engaged with global occurrences in a comprehensive way.',
    },
  },
};

// a month (YYYY-MM, "December 2023") or a day (YYYY-MM-DD, a daily handout: "28 December 2023")
const label = (k) => { const [y, m, d] = k.split('-'); return `${d ? `${+d} ` : ''}${MONTHS[+m - 1]} ${y}`; };
// a yearly booklet: '2026-1' is "2026 Part 1", '2021' just "2021"
const editionLabel = (k) => { const [y, p] = k.split('-'); return p ? `${y} ${MAGAZINE_PAGE.part(p)}` : y; };
const fmtDate = (d) => { const [y, m, day] = d.split('-'); return `${+day} ${MONTHS[+m - 1].slice(0, 3)} ${y}`; };
const fill = (s, n) => s && s.replace('{n}', n);

export function magazineView(slug) {
  const m = MAGAZINES[slug];
  if (!m) return null;
  const no = new Set(m.noCover || []);
  const issues = (m.issues || []).map(([key, pdf, mb, topic, name]) => {
    const year = key.slice(0, 4);
    const part = m.edition ? key.slice(5) || null : null;
    return {
      key, pdf, mb, topic, year, part, label: name || (m.edition ? editionLabel(key) : label(key)),
      // a yearly booklet's card is titled with the book's name (user 2026-12-10, "the title should be the book's name"): "GS Mains
      // Probable 2026 Part 1"; a named file (Economic Survey 2023-24) already is. `label` stays the edition alone for the hero, the
      // drawn covers and the file names
      title: name || (m.edition ? `${m.name} ${editionLabel(key)}` : label(key)),
      // the drawn cover's two lines at its foot: the month over the year, or the part over the year
      // a named file (Economic Survey 2023-24): its years alone at the foot
      lines: name ? [(name.match(/\d{4}\S*$/) || [name])[0], ''] : m.edition ? [part ? MAGAZINE_PAGE.part(part) : year, part ? year : ''] : key.length > 7 ? [label(key).slice(0, -5), year] : label(key).split(' '),
      art: m.coverArt || null,
      cover: m.drawn || no.has(key) ? null : `/assets/img/magazines/${m.covers}/${key}.webp${m.coversV ? `?v=${m.coversV}` : ''}`,
    };
  });
  const n = issues.length;
  const years = [...new Set(issues.map((i) => i.year))];
  // the latest: one issue, or for a yearly booklet every part of the newest year (the archive's Latest pills)
  const parts = !n ? [] : m.edition ? issues.filter((i) => i.year === issues[0].year) : [issues[0]];
  return {
    ...m, slug, issues, years, latest: issues[0], parts, latestKeys: parts.map((i) => i.key), // the hero card's title with the booklet's name, as its archive cards (user 2026-12-11, "add name to the edition"): "GS Mains Probable 2026 edition"
    edition: m.edition ? `${m.name} ${issues[0].year} edition` : null,
    // a series with no PDFs (The Analyst): the hero's drawn cover
    poster: m.watch?.poster && { ...m.watch.poster, key: 'poster', cover: null, play: true },
    unit: m.unit || 'issue', coverName: m.short || m.name, lede: fill(m.lede, n),
    published: m.latestPublished ? fmtDate(m.latestPublished) : null,
    strip: m.strip && m.strip.map(([k, v]) => [k, fill(v, n)]),
    archive: m.archive && { ...m.archive, lead: m.archive.lead && fill(m.archive.lead, n) },
    why: m.why && m.why.figures ? { ...m.why, figures: m.why.figures.map(([v, words]) => [fill(v, n), words]) } : m.why,
  };
}

export const magazineSlugs = () => Object.keys(MAGAZINES);
