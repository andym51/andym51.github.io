/* ------------------------------------------------------------------
   data.js — every link on the site.

   To add a link:      add an object to the right section's `links`
   To hide a link:     set `enabled: false` (keeps it around for later)
   To reorder:         move it; numbers renumber themselves

   Name, tagline and bio are NOT here — they live as real HTML in
   index.html so crawlers and social scrapers see them without
   running JavaScript. Edit the copy there.
   ------------------------------------------------------------------ */

/* Hosts Andy owns. `utm_source=andymoranio` is appended to these and only
   these — third-party links stay clean. Convention set in commit f3ec844. */
const OWNED_HOSTS = ['adastrafp.com', 'programmersknow.com', 'andythemoron.com'];

const UTM_SOURCE = 'andymoranio';

const SECTIONS = [
  {
    id: 'work',
    label: 'work',
    links: [
      {
        label: 'ad astra financial planning',
        note: 'flat-fee planning for people in tech',
        url: 'https://adastrafp.com/',
        tag: 'site',
      },
      {
        label: 'bio',
        note: 'at core planning',
        url: 'https://www.corepln.com/andy-moran',
        tag: 'site',
      },
    ],
  },

  {
    id: 'free',
    label: 'free resources',
    links: [
      {
        label: 'maximize your equity and benefits in tech',
        note: 'free 2-hour video course',
        url: 'https://adastrafp.com/equity-course/',
        tag: 'course',
      },
      {
        label: 'ipo guide for tech professionals',
        url: 'https://adastrafp.com/ipo-guide/',
        tag: 'guide',
      },
      {
        label: 'alternative minimum tax (amt) calculator',
        url: 'https://adastrafp.com/amt-calculator/',
        tag: 'calc',
      },
      {
        label: 'five tax reduction tools for tech employees',
        url: 'https://adastrafp.com/tax-tools/',
        tag: 'guide',
      },
      {
        label: 'free financial triage',
        url: 'https://adastrafp.com/free-financial-triage',
        tag: 'site',
        enabled: false,
      },
    ],
  },

  {
    id: 'listen',
    label: 'listen',
    links: [
      {
        label: 'unexpected hobbies of financial advisors',
        note: 'on van camping',
        url: 'https://www.youtube.com/watch?v=ymg4qhgPFew',
        tag: 'video',
      },
      {
        label: 'connect 4',
        note: "core planning's interview series",
        url: 'https://www.youtube.com/watch?v=MtwFs_B3S6g',
        tag: 'video',
      },
      {
        label: 'generate a life well lived',
        note: 'on money and mindset',
        url: 'https://www.buzzsprout.com/2162344/14934984-redefining-success-crafting-a-life-of-financial-freedom-and-personal-growth-with-special-guest-andy-moran',
        tag: 'podcast',
      },
    ],
  },

  {
    id: 'elsewhere',
    label: 'elsewhere',
    links: [
      {
        label: 'linkedin',
        url: 'https://linkedin.com/in/andymoranio',
        tag: 'social',
        icon: 'linkedin',
      },
      {
        label: 'threads',
        url: 'https://www.threads.net/@andymoranio',
        tag: 'social',
        icon: 'threads',
      },
      {
        label: 'instagram',
        note: 'adventures and stories from the lake',
        url: 'https://instagram.com/andymoranio',
        tag: 'social',
        icon: 'instagram',
      },
      {
        label: 'twitter',
        url: 'https://twitter.com/andymoranio',
        tag: 'social',
        enabled: false,
      },
      {
        label: 'programmers know',
        url: 'https://programmersknow.com',
        tag: 'site',
        enabled: false,
      },
      {
        label: 'programming blog',
        url: 'https://andythemoron.com',
        tag: 'blog',
        enabled: false,
      },
      {
        label: 'andymoran.eth',
        url: 'https://etherscan.io/address/0xa7172799efba853d23a889188c7acfb5bcb88376',
        tag: 'web3',
        enabled: false,
      },
    ],
  },
];
