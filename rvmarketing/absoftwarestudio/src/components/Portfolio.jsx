import { useState, useMemo } from 'react';
import { Layers, Building2, Boxes, ArrowUpRight } from 'lucide-react';
import Container from './Container';
import Reveal from './Reveal';
import portfolioShots from 'virtual:portfolio-manifest';

const techFilters = [
  "Shopify", "WordPress / WooCommerce", "Webflow", "Wix", "Squarespace",
  "Framer", "Thinkific", "Laravel / PHP", "Python / Django"
];

const industryFilters = [
  "Healthcare & Dental", "Finance / Fintech", "Legal", "Real Estate",
  "Fashion & Apparel", "Jewelry", "Food & Beverage", "Beauty / Skincare",
  "Construction / Roofing", "Hospitality / Travel", "Education / Kids",
  "Yoga / Fitness", "Solar / Energy", "Pharma", "Events",
  "Nonprofit / Donation", "Pet", "Automotive", "Art / Photography"
];

// Industry Solutions view — groups real, live projects by the business problem
// they solve, repositioning the work as outcome-driven solutions delivery.
const solutionFilters = [
  "Healthcare", "Restaurant", "Recruitment", "Finance",
  "CRM", "Ecommerce", "Custom Software"
];


// Original brand marks (local SVGs) for the technology filter chips.
const techLogos = {
  "Shopify": { slug: 'shopify', color: '96BF48' },
  "WordPress / WooCommerce": { slug: 'wordpress', color: '21759B' },
  "Webflow": { slug: 'webflow', color: '146EF5' },
  "Wix": { slug: 'wix', color: '0C6EFC' },
  "Squarespace": { slug: 'squarespace', color: '111111' },
  "Framer": { slug: 'framer', color: '0055FF' },
  "Thinkific": { slug: 'thinkific', color: '243DFF' },
  "Laravel / PHP": { slug: 'laravel', color: 'FF2D20' },
  "Python / Django": { slug: 'python', color: '3776AB' }
};

const portfolioData = {
  technology: {
    "Shopify": [
      { name: "Nolah Mattress", desc: "DTC mattress store", url: "https://www.nolahmattress.com/" },
      { name: "Reason Clothing", desc: "Men / women / kids fashion", url: "https://reasonclothing.com/" },
      { name: "Snowfoam", desc: "Car care & accessories (AU)", url: "https://snowfoam.com.au/" },
      { name: "Footworld UK", desc: "Footwear store", url: "https://www.footworlduk.com/" },
      { name: "Cowboy", desc: "Single-product e-bike store", url: "https://cowboy.com/" },
      { name: "State Bicycle Co.", desc: "Bicycle e-commerce", url: "https://www.statebicycle.com/" },
      { name: "Liewood", desc: "Kids lifestyle brand", url: "https://www.liewood.com/" },
      { name: "Goli", desc: "Supplements & gummies", url: "https://goli.com/" },
      { name: "Melora", desc: "Multilingual Shopify (SE)", url: "https://melora.se/" }
    ],
    "WordPress / WooCommerce": [
      { name: "BTPI", desc: "High-SKU WooCommerce, 90+ PageSpeed", url: "https://btpi.com/" },
      { name: "Nucleon Audio", desc: "Audio products & one-pager", url: "https://nucleonaudio.com/" },
      { name: "MyITHub", desc: "High-SKU IT marketplace (AU)", url: "https://www.myithub.com.au/" },
      { name: "SolidPrint3D", desc: "3D-printing store (UK)", url: "https://www.solidprint3d.co.uk/" },
      { name: "Mammacita", desc: "Multilingual store (DE)", url: "https://www.mammacita.de/" },
      { name: "Stoneleigh Coffee", desc: "Coffee e-commerce", url: "https://stoneleighcoffee.com/" },
      { name: "RV Technologies", desc: "Custom corporate WordPress", url: "https://rvtechnologies.com/" },
      { name: "Natalie Welch", desc: "Author / blog (AU)", url: "https://www.nataliewelch.com.au/" }
    ],
    "Webflow": [
      { name: "DesignJoy", desc: "Design subscription", url: "https://www.designjoy.co/" },
      { name: "Ignite Agency", desc: "Agency site", url: "https://igniteagency.com/" },
      { name: "FitGrid", desc: "Fitness SaaS", url: "https://www.fitgrid.com/" },
      { name: "Spectup", desc: "Startup consultancy", url: "https://www.spectup.com/" },
      { name: "Voicenary", desc: "Product site", url: "https://voicenary.com/" },
      { name: "Design Plus Motion", desc: "Motion design studio", url: "https://www.designplusmotion.com/" },
      { name: "The Waffle Co", desc: "Food brand (CA)", url: "https://www.thewaffleco.ca/" }
    ],
    "Wix": [
      { name: "SRMG", desc: "Media group", url: "https://www.srmg.co/" },
      { name: "Sally Miller", desc: "Fashion brand", url: "https://www.sallymiller.com/" },
      { name: "Creatably", desc: "Creative brand", url: "https://www.creatably.com/" },
      { name: "Gourmet2Go", desc: "Food ordering (AU)", url: "https://www.gourmet2go.com.au/" },
      { name: "DataDirect", desc: "Data services (IE)", url: "https://www.datadirect.ie/" },
      { name: "WWStay", desc: "Serviced apartments", url: "https://www.wwstay.com/" },
      { name: "Penhaligons", desc: "Lifestyle (AU)", url: "https://www.penhaligons.com.au/" }
    ],
    "Squarespace": [
      { name: "Stykka", desc: "Furniture / design", url: "https://www.stykka.com/" },
      { name: "Folkologie", desc: "Homewares (AU)", url: "https://www.folkologie.com.au/" },
      { name: "Rogue Creatives", desc: "Creative agency", url: "https://www.roguecreatives.com/" },
      { name: "Divine Decors", desc: "Interiors", url: "https://www.divinedecors.net/" },
      { name: "Maven MVN", desc: "E-commerce", url: "https://mavenmvn.com/" },
      { name: "People Piece", desc: "Consultancy", url: "https://www.peoplepiece.com/" },
      { name: "Holly Birch Photography", desc: "Photography portfolio", url: "https://www.hollybirchphotography.com/" }
    ],
    "Framer": [
      { name: "Augmento", desc: "Product site", url: "https://augmento.com/" },
      { name: "Reworked AI", desc: "AI product", url: "https://www.reworked.ai/" },
      { name: "Oscilar", desc: "Fintech / risk platform", url: "https://oscilar.com/" },
      { name: "Snackpass", desc: "Ordering platform", url: "https://www.snackpass.co/" }
    ],
    "Thinkific": [
      { name: "Relationship Development Program", desc: "Course platform", url: "https://www.relationshipdevelopmentprogram.com/" },
      { name: "SEOS", desc: "E-learning (SI)", url: "https://www.seos.si/" },
      { name: "CompliQuest", desc: "Compliance training", url: "https://www.compliquest.com/" },
      { name: "Quality Yoga", desc: "Yoga learning platform", url: "https://quality.yoga/" },
      { name: "Language Teacher Resources", desc: "Education (AU)", url: "https://www.languageteacherresources.com.au/" },
      { name: "Pay As You Learn", desc: "Course platform", url: "https://www.payasyoulearn.com/" }
    ],
    "Laravel / PHP": [
      { name: "PetroEdge Asia", desc: "Training platform", url: "https://petroedgeasia.net/" },
      { name: "ShipJetpack", desc: "Shipping / logistics", url: "https://shipjetpack.com/" },
      { name: "MySeaTime", desc: "Maritime learning", url: "https://www.myseatime.com/" },
      { name: "AutoGuru", desc: "Auto-service marketplace (IE)", url: "https://autoguru.ie/" },
      { name: "ActionTrails", desc: "Outdoor platform", url: "https://www.actiontrails.com/" }
    ],
    "Python / Django": [
      { name: "Rexett", desc: "Outsourcing platform", url: "https://www.rexett.com/" },
      { name: "WWStay", desc: "Travel / serviced apartments", url: "https://wwstay.com/" },
      { name: "MET International", desc: "Energy / commodities", url: "https://international.met.com/en/" },
      { name: "Arnie Software", desc: "SaaS product", url: "https://www.arniesoftware.com/" },
      { name: "Convr", desc: "Insurance AI automation", url: "https://convr.com/" }
    ],
  },
  industry: {
    "Healthcare & Dental": [
      { name: "GigHealth", desc: "Healthcare staffing", url: "https://gighealth.com/" },
      { name: "Progyny", desc: "Fertility benefits", url: "https://progyny.com/" },
      { name: "RHO World", desc: "Global health research", url: "https://www.rhoworld.com/" },
      { name: "Village Dental", desc: "Dental practice", url: "https://www.villagedentaldtc.com/" },
      { name: "Austin Oral Surgery", desc: "Oral surgery", url: "https://austinoralsurgery.com/" },
      { name: "Gena HealthX", desc: "Genomics healthcare", url: "https://www.genahealthx.com/" }
    ],
    "Finance / Fintech": [
      { name: "OakNorth", desc: "Digital bank (UK)", url: "https://www.oaknorth.co.uk/" },
      { name: "Lending Expert", desc: "Loan comparison (UK)", url: "https://www.lendingexpert.co.uk/" },
      { name: "Appreciate Wealth", desc: "Wealth management", url: "https://appreciatewealth.com/" },
      { name: "FCMB UK", desc: "Banking (UK)", url: "https://www.fcmbuk.com/" },
      { name: "Wealthzi", desc: "Investing platform", url: "https://www.wealthzi.com/" },
      { name: "Stellar Accounts", desc: "Accounting (AU)", url: "https://stellaraccounts.com.au/" }
    ],
    "Legal": [
      { name: "FVF Law Firm", desc: "Litigation", url: "https://www.fvflawfirm.com/" },
      { name: "White Horse Law", desc: "Legal practice", url: "https://www.whitehorselaw.com/" },
      { name: "Bilson Law", desc: "Law firm (AU)", url: "https://bilsonlaw.com.au/" },
      { name: "Smith and Lee", desc: "Law firm", url: "https://smithandlee.com/" },
      { name: "Michael Conley", desc: "Legal practice (AU)", url: "https://michaelconley.com.au/" }
    ],
    "Real Estate": [
      { name: "Serhant", desc: "Luxury real estate", url: "https://serhant.com/" },
      { name: "Compass", desc: "Real estate platform", url: "https://www.compass.com/" },
      { name: "The Agency RE", desc: "Brokerage", url: "https://www.theagencyre.com/" },
      { name: "Daniel Heider", desc: "Luxury agent", url: "https://danielheider.com/" },
      { name: "EV Real Estate", desc: "Engel & Völkers", url: "https://www.evrealestate.com/" },
      { name: "Ranch Resort Realty", desc: "Ranch & resort sales", url: "https://ranchresortrealty.com/" }
    ],
    "Fashion & Apparel": [
      { name: "Motel Rocks", desc: "Women's fashion", url: "https://www.motelrocks.com/" },
      { name: "Reason Clothing", desc: "Men/women/kids", url: "https://reasonclothing.com/" },
      { name: "Liewood", desc: "Kids / lifestyle", url: "https://www.liewood.com/" },
      { name: "Little Dutch", desc: "Kids brand", url: "https://little-dutch.com/en-uk" },
      { name: "Paterson League", desc: "Streetwear", url: "https://patersonleague.com/" },
      { name: "Lookbook Store", desc: "Women's fashion", url: "https://lookbookstore.com/" }
    ],
    "Jewelry": [
      { name: "Grown Brilliance", desc: "Lab-grown diamonds", url: "https://www.grownbrilliance.com/" },
      { name: "Monica Vinader", desc: "Fine jewelry", url: "https://www.monicavinader.com/" },
      { name: "Mociun", desc: "Designer jewelry", url: "https://mociun.com/" },
      { name: "Linjer", desc: "Accessories & jewelry", url: "https://www.linjer.co/en-lu" },
      { name: "Queensmith", desc: "Bespoke jewellers (UK)", url: "https://queensmith.co.uk/" },
      { name: "Assay Jewelers", desc: "Fine jewelry", url: "https://assayjewelers.com/" }
    ],
    "Food & Beverage": [
      { name: "Mughal Mahal", desc: "Restaurant & online ordering", url: "https://mughalmahal.com/" },
      { name: "Olipop", desc: "Functional soda", url: "https://drinkolipop.com/" },
      { name: "Poppi", desc: "Prebiotic soda", url: "https://drinkpoppi.com/" },
      { name: "Hippeas", desc: "Snacks", url: "https://hippeas.com/" },
      { name: "Gourmet2Go", desc: "Meals (AU)", url: "https://www.gourmet2go.com.au/" },
      { name: "Bok Chicken", desc: "Restaurant", url: "https://www.bokchicken.com/" }
    ],
    "Beauty / Skincare": [
      { name: "Nine Yards", desc: "Hair care (AU)", url: "https://nineyardsaustralia.com/" },
      { name: "Skin Bargains", desc: "Skincare store", url: "https://skinbargains.com/" },
      { name: "We Are Wild", desc: "Natural deodorant", url: "https://wearewild.com/" },
      { name: "High End Beauty", desc: "Skincare", url: "https://www.highendbeauty.com/" },
      { name: "Ilona", desc: "Skincare", url: "https://ilona.com/" },
      { name: "Cleo & Coco", desc: "Natural beauty", url: "https://cleoandcoco.com/" }
    ],
    "Construction / Roofing": [
      { name: "CBS Builders", desc: "Construction (AU)", url: "https://cbsbuilders.com.au/" },
      { name: "Hyvest Homes", desc: "Home building", url: "https://hyvesthomes.com/" },
      { name: "Merion Projects", desc: "Construction (AU)", url: "https://www.merionprojects.com.au/" },
      { name: "CladMe", desc: "Cladding", url: "https://www.cladme.com/" },
      { name: "Citizen Components", desc: "Construction components", url: "https://www.citizencomponents.com/" }
    ],
    "Hospitality / Travel": [
      { name: "Masaya Experience", desc: "Eco resort", url: "https://www.masaya-experience.com/" },
      { name: "Top Tier Vacation Rentals", desc: "Rentals", url: "https://toptiervacationrentals.com/" },
      { name: "Queen Travels", desc: "Travel agency (US)", url: "https://www.queentravels.us/" },
      { name: "Outpost Goa", desc: "Hospitality (IN)", url: "https://outpostgoa.com/" },
      { name: "Manausa", desc: "Relocation & real estate", url: "https://www.manausa.com/" },
      { name: "Gayup Travel", desc: "Travel experiences", url: "https://www.gayuptravel.com/" }
    ],
    "Education / Kids": [
      { name: "Wimpy Kid", desc: "Book / education brand", url: "https://wimpykid.com/" },
      { name: "The Spark Center", desc: "Kids learning", url: "https://thesparkcenter.net/" },
      { name: "Language Teacher Resources", desc: "Education (AU)", url: "https://www.languageteacherresources.com.au/" },
      { name: "Craft Box Girls", desc: "Kids activities", url: "https://craftboxgirls.com/" },
      { name: "The Lucky Needle", desc: "Education", url: "https://theluckyneedle.com/" },
      { name: "Smiles and Steps", desc: "Kids wellbeing", url: "https://smilesandsteps.com/" }
    ],
    "Yoga / Fitness": [
      { name: "Quality Yoga", desc: "Yoga platform", url: "https://quality.yoga/" },
      { name: "Meghan Currie Yoga", desc: "Yoga brand", url: "https://meghancurrieyoga.com/" },
      { name: "YouAligned", desc: "Wellness media", url: "https://youaligned.com/" },
      { name: "Kavaalya", desc: "Yoga / wellness (multilingual)", url: "https://kavaalya.com/" },
      { name: "Vurb Wellness", desc: "Wellness", url: "https://www.vurbwellness.com/" },
      { name: "FitGrid", desc: "Fitness SaaS", url: "https://www.fitgrid.com/" }
    ],
    "Solar / Energy": [
      { name: "Trilogy Energy", desc: "Solar", url: "https://trilogyenergy.com/" },
      { name: "Luv Solar", desc: "Solar (AU)", url: "https://luvsolar.com.au/" },
      { name: "Sunblast Solar", desc: "Solar (AU)", url: "https://sunblastsolar.com.au/" },
      { name: "Langy Energy", desc: "Energy", url: "https://www.langy-energy.com/" }
    ],
    "Pharma": [
      { name: "SkyCell", desc: "Pharma cold-chain (CH)", url: "https://skycell.ch/" },
      { name: "Rednovius", desc: "Pharma", url: "https://www.rednovius.com/" },
      { name: "Solara", desc: "Pharma (IN)", url: "https://solara.co.in/" }
    ],
    "Events": [
      { name: "emc3", desc: "Events agency", url: "https://emc3.com/" },
      { name: "OBJX Studio", desc: "Experiential", url: "https://www.objx.studio/" },
      { name: "Uptown Events", desc: "Events (UK)", url: "https://uptownevents.co.uk/" },
      { name: "Alix", desc: "Events venue (BE)", url: "https://alix.gent/" }
    ],
    "Nonprofit / Donation": [
      { name: "Cure.org", desc: "Medical missions", url: "https://cure.org/" },
      { name: "US Hunger", desc: "Food relief", url: "https://ushunger.org/" },
      { name: "Queensboro Dance Festival", desc: "Arts nonprofit", url: "https://queensborodancefestival.org/" },
      { name: "Sparrows Landing Global", desc: "Charity", url: "https://sparrowslandingglobal.org/" },
      { name: "Katal Center", desc: "Advocacy", url: "https://katalcenter.org/" }
    ],
    "Pet": [
      { name: "Furgrove", desc: "Pet products (AU)", url: "https://www.furgrove.com.au/" },
      { name: "Bibim Paws", desc: "Pet food", url: "https://bibimpaws.com/" },
      { name: "Bow Wow Pet Pal", desc: "Pet care", url: "https://www.bowwowpetpal.com/" }
    ],
    "Automotive": [
      { name: "VA Tire", desc: "Tyres & auto", url: "https://vatire.com/" },
      { name: "AutoGuru", desc: "Auto-service marketplace", url: "https://autoguru.ie/" },
      { name: "Snowfoam", desc: "Car care (AU)", url: "https://snowfoam.com.au/" }
    ],
    "Art / Photography": [
      { name: "Kelly Peters Art", desc: "Fine art", url: "https://www.kellypetersart.com/" },
      { name: "Inka Art House", desc: "Art studio", url: "https://inkaarthouse.com/" },
      { name: "PriPri Design", desc: "Design studio", url: "https://pripridesign.com/" },
      { name: "Garrott Designs", desc: "Design portfolio", url: "https://garrottdesigns.com/" },
      { name: "Christopher Brown Photo", desc: "Photography", url: "https://christopherbrownphoto.com/" }
    ]
  },
  // Solution buckets reuse real, live projects — grouped by the operational problem solved.
  solutions: {
    "Healthcare": [
      { name: "GigHealth", desc: "Healthcare staffing platform", url: "https://gighealth.com/" },
      { name: "Progyny", desc: "Fertility benefits platform", url: "https://progyny.com/" },
      { name: "Gena HealthX", desc: "Genomics healthcare app", url: "https://www.genahealthx.com/" },
      { name: "Austin Oral Surgery", desc: "Practice & patient workflows", url: "https://austinoralsurgery.com/" },
      { name: "iChemist", desc: "AI medical search engine", url: "https://ichemist.md/" },
      { name: "RHO World", desc: "Global health research", url: "https://www.rhoworld.com/" }
    ],
    "Restaurant": [
      { name: "Mughal Mahal", desc: "Restaurant & online ordering", url: "https://mughalmahal.com/" },
      { name: "Bok Chicken", desc: "Multi-location restaurant", url: "https://www.bokchicken.com/" },
      { name: "Gourmet2Go", desc: "Online ordering & delivery (AU)", url: "https://www.gourmet2go.com.au/" },
      { name: "The Waffle Co", desc: "Food brand & ordering (CA)", url: "https://www.thewaffleco.ca/" }
    ],
    "Recruitment": [
      { name: "Rexett", desc: "Outsourcing & talent platform", url: "https://www.rexett.com/" },
      { name: "GigHealth", desc: "Healthcare staffing & hiring", url: "https://gighealth.com/" },
      { name: "AutoGuru", desc: "Service-provider marketplace (IE)", url: "https://autoguru.ie/" }
    ],
    "Finance": [
      { name: "OakNorth", desc: "Digital lending bank (UK)", url: "https://www.oaknorth.co.uk/" },
      { name: "Lending Expert", desc: "Loan comparison & leads (UK)", url: "https://www.lendingexpert.co.uk/" },
      { name: "Appreciate Wealth", desc: "Wealth management platform", url: "https://appreciatewealth.com/" },
      { name: "Convr", desc: "Insurance underwriting automation", url: "https://convr.com/" },
      { name: "Wealthzi", desc: "Investing platform", url: "https://www.wealthzi.com/" },
      { name: "MasLife", desc: "Personal finance app", url: "https://maslife.com/" }
    ],
    "CRM": [
      { name: "Rexett", desc: "Pipeline & workflow automation", url: "https://www.rexett.com/" },
      { name: "Convr", desc: "Lead routing & data automation", url: "https://convr.com/" },
      { name: "Arnie Software", desc: "SaaS product & dashboards", url: "https://www.arniesoftware.com/" },
      { name: "RV Technologies", desc: "Custom corporate platform", url: "https://rvtechnologies.com/" }
    ],
    "Ecommerce": [
      { name: "Nolah Mattress", desc: "DTC operations & store", url: "https://www.nolahmattress.com/" },
      { name: "Goli", desc: "High-volume supplements store", url: "https://goli.com/" },
      { name: "MyITHub", desc: "High-SKU IT marketplace (AU)", url: "https://www.myithub.com.au/" },
      { name: "State Bicycle Co.", desc: "Bicycle e-commerce", url: "https://www.statebicycle.com/" },
      { name: "Snowfoam", desc: "Car-care store & ops (AU)", url: "https://snowfoam.com.au/" },
      { name: "Olipop", desc: "Functional beverage DTC", url: "https://drinkolipop.com/" }
    ],
    "Custom Software": [
      { name: "Shell", desc: "IoT + AI data systems", url: "https://www.shell.com/" },
      { name: "MET International", desc: "Energy / commodities platform", url: "https://international.met.com/en/" },
      { name: "R3mote", desc: "IoT water-monitoring platform", url: "https://www.r3mote.io/" },
      { name: "ShipJetpack", desc: "Shipping & logistics software", url: "https://shipjetpack.com/" },
      { name: "MySeaTime", desc: "Maritime operations & learning", url: "https://www.myseatime.com/" },
      { name: "PetroEdge Asia", desc: "Training & operations platform", url: "https://petroedgeasia.net/" }
    ]
  }
};

// Sites that block all automated screenshot services — use a self-hosted file only
// (drop an image into src/portfolio/), never the live services.
const blockedSites = new Set([
  'nolahmattress-com', 'statebicycle-com', 'melora-se', 'snowfoam-com-au'
]);

const slugify = (raw) => {
  try {
    return new URL(raw.startsWith('http') ? raw : `https://${raw}`)
      .hostname.replace(/^www\./, '').replace(/[^a-z0-9]+/gi, '-').toLowerCase();
  } catch {
    return '';
  }
};

// ---------------------------------------------------------------------------
// Local screenshots — drop ANY image into public/portfolio/ and it shows up.
// A tiny Vite plugin (see vite.config.js) lists that folder as the virtual
// module below; the files are served straight from /portfolio/<name>. Matching
// is by brand name, not an exact filename, so all of these work for
// https://btpi.com/ :  btpi.png · btpi-com.png · BTPI.webp · "Btpi - home.jpg"
// Name the file after the project's domain (or anything containing the brand
// name) and the right card picks it up automatically. No code edit needed.
// (The list comes from the `virtual:portfolio-manifest` import at the top.)
// ---------------------------------------------------------------------------
const normalize = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

// Index every dropped-in file by its normalized basename (extension stripped).
const localShotIndex = portfolioShots
  .map((file) => ({
    key: normalize(file.replace(/\.[^.]+$/, '')),
    url: `/portfolio/${encodeURIComponent(file)}`
  }))
  .filter((entry) => entry.key.length >= 3);

// Brand token = the second-level domain, e.g. https://www.solidprint3d.co.uk/
// -> "solidprint3d". This is what we match filenames against.
const brandToken = (raw) => {
  try {
    const host = new URL(raw.startsWith('http') ? raw : `https://${raw}`)
      .hostname.replace(/^www\./, '');
    return normalize(host.split('.')[0]);
  } catch {
    return '';
  }
};

// Find the best local screenshot for a project by matching its brand token (or
// its display name) against the dropped-in filenames. Returns a URL or null.
const findLocalShot = (url, name) => {
  const tokens = [brandToken(url), normalize(name)].filter((t) => t.length >= 3);
  let best = null;
  for (const { key, url: assetUrl } of localShotIndex) {
    for (const t of tokens) {
      const hit = key === t || key.includes(t) || t.includes(key);
      if (!hit) continue;
      // Score: exact match wins, otherwise the longest overlap is most specific.
      const score = (key === t ? 1000 : 0) + Math.min(key.length, t.length);
      if (!best || score > best.score) best = { url: assetUrl, score };
    }
  }
  return best ? best.url : null;
};

// Local screenshot only — no external API calls.
function ScreenshotImg({ url, name }) {
  const localSrc = useMemo(() => findLocalShot(url, name), [url, name]);
  const [failed, setFailed] = useState(false);

  if (!localSrc || failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-dark to-brand-navy p-4 text-center">
        <span className="text-lg font-semibold text-white">{name}</span>
      </div>
    );
  }

  return (
    <img
      src={localSrc}
      alt={`${name} website screenshot`}
      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
      loading="lazy"
      decoding="async"
      width="480"
      height="320"
      onError={() => setFailed(true)}
    />
  );
}

const getProjectHref = (url) => (url.startsWith('http') ? url : `https://${url}`);

const displayUrl = (raw) => {
  try {
    const host = new URL(getProjectHref(raw)).hostname.replace(/^www\./, '');
    if (host.includes('apps.apple.com')) return 'App Store';
    if (host.includes('play.google.com')) return 'Google Play';
    return host;
  } catch {
    return raw;
  }
};

function Portfolio() {
  const [viewMode, setViewMode] = useState('technology');
  const [activeFilter, setActiveFilter] = useState('Shopify');

  const filtersByMode = {
    technology: techFilters,
    industry: industryFilters,
    solutions: solutionFilters
  };
  const defaultFilterByMode = {
    technology: 'Shopify',
    industry: 'Healthcare & Dental',
    solutions: 'Healthcare'
  };
  const currentFilters = filtersByMode[viewMode];

  const handleToggleChange = (mode) => {
    setViewMode(mode);
    setActiveFilter(defaultFilterByMode[mode]);
  };

  // Cap cards per filter so the grid stays light — fewer external screenshots per view.
  const MAX_PER_FILTER = 6;
  const filteredProjects = useMemo(() => {
    return (portfolioData[viewMode][activeFilter] || []).slice(0, MAX_PER_FILTER);
  }, [viewMode, activeFilter]);

  return (
    <section id="portfolio" className="bg-slate-50 py-24">
      <Container>
        <Reveal className="mx-auto mb-12 max-w-3xl text-center">
          <p className="eyebrow">Portfolio</p>
          <h2 className="section-title mt-5">
            Selected work and success stories
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600">
            Browse by the technology we built on, the industry we built it for, or the
            business solution it powers — real, live projects shipped for brands across
            the US, Australia, the UK and beyond.
          </p>

          {/* TOP TOGGLE */}
          <div className="mt-10 flex justify-center">
            <div className="inline-flex flex-wrap justify-center rounded-full border border-slate-200 bg-white p-1 shadow-sm">
              <button
                onClick={() => handleToggleChange('technology')}
                className={`flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium transition-all ${
                  viewMode === 'technology'
                  ? 'bg-gradient-to-r from-brand-amber to-brand-gold text-slate-950 shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Layers size={16} />
                By Technology
              </button>
              <button
                onClick={() => handleToggleChange('industry')}
                className={`flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium transition-all ${
                  viewMode === 'industry'
                  ? 'bg-gradient-to-r from-brand-amber to-brand-gold text-slate-950 shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Building2 size={16} />
                By Industry
              </button>
              <button
                onClick={() => handleToggleChange('solutions')}
                className={`flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium transition-all ${
                  viewMode === 'solutions'
                  ? 'bg-gradient-to-r from-brand-amber to-brand-gold text-slate-950 shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Boxes size={16} />
                By Solution
              </button>
            </div>
          </div>

          {/* FILTER TABS */}
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {currentFilters.map((filter) => {
              const logo = viewMode === 'technology' ? techLogos[filter] : null;
              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                    activeFilter === filter
                      ? 'border-brand-dark bg-brand-dark text-white shadow-md'
                      : 'border-slate-200 bg-white text-slate-600 shadow-sm hover:border-brand-amber/50 hover:text-amber-700'
                  }`}
                >
                  {logo && (
                    <img
                      src={`/icons/${logo.slug}-${logo.color}.svg`}
                      alt=""
                      aria-hidden="true"
                      className={`h-3.5 w-3.5${activeFilter === filter ? ' brightness-0 invert' : ''}`}
                      loading="lazy"
                      width="14"
                      height="14"
                    />
                  )}
                  {filter}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* PROJECTS GRID */}
        <div className="grid min-h-[400px] gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, idx) => (
              <a
                href={getProjectHref(project.url)}
                target="_blank"
                rel="noopener noreferrer"
                key={`${project.name}-${idx}`}
                className="group flex animate-fadeIn cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-brand-amber/40 hover:shadow-xl"
              >
                <div className="relative h-[220px] overflow-hidden bg-slate-100">
                  <ScreenshotImg url={project.url} name={project.name} />
                  <div className="absolute left-4 top-4">
                    <span className="rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-900 shadow-sm">
                      {activeFilter}
                    </span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between">
                    <h3 className="text-lg font-bold text-slate-900">{project.name}</h3>
                    <ArrowUpRight size={18} className="text-slate-300 transition group-hover:text-brand-amber" />
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">
                    {project.desc}
                  </p>
                  <div className="mt-4 border-t border-slate-50 pt-4">
                    <span className="text-xs font-medium text-amber-700">
                      {displayUrl(project.url)}
                    </span>
                  </div>
                </div>
              </a>
            ))
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center py-20 italic text-slate-400">
              Case studies coming soon for this category.
            </div>
          )}
        </div>
      </Container>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
      ` }} />
    </section>
  );
}

export default Portfolio;
