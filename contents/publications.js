const publications = [
  {
    date: '12-01-2026',
    title:
      'Swapping carbonate for silicate in agricultural enhanced rock weathering',
    href: 'https://doi.org/10.1029/2025EF007197',
    color: 'grey',
    summary:
      "Enhanced silicate weathering isn't necessarily better for the climate than agricultural liming. We present a framework to explore the carbon removal trade-offs of swapping one for the other.",
    journal: "Earth's Future",
    links: [
      {
        label: 'Explainer article',
        href: '/research/carbonate-silicate-swap',
      },
    ],
  },
  {
    date: '11-23-2026',
    title:
      'Integrated assessment models overestimate carbon removal from enhanced weathering',
    href: 'https://doi.org/10.70212/cdrxiv.2026501.v1',
    color: 'grey',
    summary:
      'Integrated assessment models produce some of the largest estimates of enhanced weathering carbon removal. Soil chemistry can lower those estimates by more than half.',
    journal: 'CDRXIV',
    links: [
      {
        label: 'Press coverage',
        href: 'https://www.technologyreview.com/2026/11/23/1149392/why-using-rocks-for-carbon-removal-could-eventually-reduce-crop-growth/',
      },
    ],
  },
  {
    date: '11-23-2026',
    title: 'How much enhanced weathering carbon removal can croplands sustain?',
    href: 'https://doi.org/10.31223/X57522',
    color: 'grey',
    summary:
      'Many large-scale models project enhanced weathering carbon removal rates that could raise soil pH too high. We quantify the effect and propose limits for future estimates.',
    journal: 'EarthArXiv',
    links: [
      {
        label: 'Press coverage',
        href: 'https://www.technologyreview.com/2026/11/23/1149392/why-using-rocks-for-carbon-removal-could-eventually-reduce-crop-growth/',
      },
    ],
  },
  {
    date: '05-20-2026',
    title:
      'Forest carbon protocols underestimate climate-driven carbon loss risks',
    href: 'https://doi.org/10.1038/s41586-026-10571-y',
    color: 'green',
    summary:
      "With colleagues, we mapped forest carbon loss risk in the contiguous U.S. and found that California's forest offsets buffer pool is likely 2.2 to 8 times too small.",
    journal: 'Nature',
  },
  {
    date: '04-26-2026',
    title: 'Evidence of non-additional pig manure offset projects',
    href: 'https://doi.org/10.31223/X5VB6W',
    color: 'blue',
    summary:
      'We document inconsistencies in how pig manure offset projects in China account for the financial benefit of collecting and burning manure-derived methane, which calls into question the additionality of many of these projects.',
    journal: 'EarthArXiv',
    links: [
      {
        label: 'Blog post',
        href: 'https://carbonplan.org/blog/pig-manure-inconsistencies',
      },
    ],
  },

  {
    date: '02-26-2026',
    title:
      'Recentering goals: A guide to CDR policymaking for a net-negative world',
    href: 'https://files.carbonplan.org/CDR-Policy-Report.pdf',
    color: 'yellow',
    summary:
      'The purpose of CDR deployment is to enable a net-negative world. Our report presents a framework for designing CDR policies with net negativity in mind.',
    journal: 'Report',
    links: [
      {
        label: 'Zenodo',
        href: 'https://doi.org/10.5281/zenodo.18775522',
      },
    ],
  },
  {
    date: '12-01-2024',
    title:
      'Increasingly active wildfire seasons threaten the sustainability of forest-backed carbon offset programs',
    href: 'https://doi.org/10.1111/gcb.17599',
    color: 'red',
    summary:
      "In 2024, wildfires burned a record number of forests participating in California's forest offset program, exposing the danger of relying on forests to slow climate change.",
    journal: 'Global Change Biology',
  },
  {
    date: '09-15-2023',
    title: 'Carbon offsets are incompatible with the Paris Agreement',
    href: 'https://doi.org/10.1016/j.oneear.2023.08.014',
    color: 'pink',
    summary:
      'For carbon offsets to support temperature stabilization under the Paris Agreement, nearly everything about them must change.',
    journal: 'One Earth',
  },
  {
    date: '12-23-2022',
    title:
      'Economic and biophysical limits to seaweed farming for climate change mitigation',
    href: 'https://doi.org/10.1038/s41477-022-01305-9',
    color: 'teal',
    summary:
      'A paper using coupled seaweed growth and technoeconomic models to better understand the potential role of seaweed farming for carbon removal and biomass products.',
    journal: 'Nature Plants',
    links: [
      {
        label: 'Explainer article',
        href: '/research/seaweed-farming-explainer',
      },
      { label: 'Map tool', href: '/research/seaweed-farming' },
    ],
  },

  {
    date: '09-12-2022',
    title:
      'Using remote sensing to quantify the additional climate benefits of California forest carbon offset projects',
    href: 'https://doi.org/10.1111/gcb.16380',
    color: 'green',
    summary:
      'An ex post analysis shows that credited carbon sequestration in California projects is likely non-additional. These findings illustrate the importance of using dynamic baseline controls to credit carbon.',
    journal: 'Global Change Biology',
  },
  {
    date: '08-05-2022',
    title:
      'California’s forest carbon offsets buffer pool is severely undercapitalized',
    href: 'https://doi.org/10.3389/ffgc.2022.930426',
    color: 'green',
    summary:
      "An actuarial analysis of California's forest carbon offset insurance program shows that it fails to adequately address risks from wildfire and sudden oak death.",
    journal: 'Frontiers',
    links: [
      {
        label: 'Press coverage',
        href: 'https://www.nationalgeographic.com/environment/article/forests-as-carbon-offsets-climate-change-has-other-plans',
      },
    ],
  },
  {
    date: '05-11-2022',
    title:
      'Future climate risks from stress, insects and fire across US forests',
    href: 'https://doi.org/10.1111/ele.14018',
    color: 'red',
    journal: 'Ecology Letters',
    summary:
      'A paper quantifying the key climate drivers that fuel risks to forests in the United States from wildfire, drought, and insects, and projecting those risks over the 21st century.',
    links: [
      { label: 'Explainer article', href: '/research/forest-risks-explainer' },
      { label: 'Map tool', href: '/research/forest-risks' },
    ],
  },
  {
    date: '03-31-2022',
    title: 'Ocean solutions in the carbon market',
    href: 'https://www.thejot.net/article-preview/?show_article_preview=1335',
    color: 'teal',
    summary:
      'A short article outlining the challenges of incorporating ocean-based CDR into carbon markets and the need for those who know the science to track claims carefully and help others do the same.',
    journal: 'The Journal of Ocean Technology',
  },
  {
    date: '10-20-2021',
    title:
      "Systematic over-crediting in California's forest carbon offsets program",
    href: 'https://doi.org/10.1111/gcb.15943',
    color: 'green',
    summary:
      "Our paper evaluating the design of California's prominent forest carbon offsets program and demonstrate that its climate-equivalence claims fall far short on the basis of directly observable evidence.",
    journal: 'Global Change Biology',
    links: [
      {
        label: 'Explainer article',
        href: '/research/forest-offsets-explainer',
      },
      { label: 'Map tool', href: '/research/forest-offsets-crediting' },
      {
        label: 'Press coverage',
        href: 'https://www.propublica.org/article/the-climate-solution-actually-adding-millions-of-tons-of-co2-into-the-atmosphere',
      },
      { label: 'FAQ', href: '/research/forest-offsets-explainer-faq' },
    ],
  },
  {
    date: '01-14-2021',
    title: 'CDR Primer',
    href: 'https://cdrprimer.org',
    summary:
      'A new resource on the fundamentals of carbon dioxide removal and its role in addressing the climate crisis. Our team helped write, edit, and produce this free, online digital book.',
    journal: 'Book',
    color: 'secondary',
  },

  {
    date: '06-19-2020',
    title:
      'Climate-driven risks to the climate mitigation potential of forests',
    href: 'https://doi.org/10.1126/science.aaz7005',
    summary:
      'Team members contributed to a review paper on physical risks to forest carbon, like fire, drought, and insects, and why that matters for thinking about the role of forests in climate change mitigation.',
    color: 'green',
    journal: 'Science',
    links: [
      {
        label: 'Press coverage',
        href: 'https://www.rollingstone.com/politics/politics-features/tree-planting-wont-stop-climate-crisis-1020500/',
      },
    ],
  },
]
export default publications
