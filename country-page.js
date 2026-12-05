const countryDetails = [
  {
    slug: "brunei", name: "Brunei", flag: "🇧🇳", region: "Island Southeast Asia · Borneo",
    capital: "Bandar Seri Begawan", languages: "Malay (official)", currency: "Brunei dollar (BND)",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Kampong_Ayer%2C_Brunei_in_January_2026_%28DSCF1416%29.jpg/1920px-Kampong_Ayer%2C_Brunei_in_January_2026_%28DSCF1416%29.jpg",
    imageCredit: { text: "Photo: Yu Chu Chin · CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Kampong_Ayer,_Brunei_in_January_2026_(DSCF1416).jpg" },
    intro: "A small sultanate with a remarkable contrast: quiet water villages and immense rainforest, gilded domes and deep green canopy.",
    storyHeading: "A river city, a forest country.",
    story: "Brunei Darussalam sits on the north coast of Borneo, surrounded by the Malaysian state of Sarawak. Its capital gathers grand architecture, waterfront life, and the historic settlement of Kampong Ayer, while much of the interior remains covered by tropical forest. Malay culture and Islam are central to the country's public life.",
    highlights: [
      { title: "Kampong Ayer", label: "Life on the water", text: "A network of stilt houses and walkways along the Brunei River, often described as a water village. See it from the waterfront or by local boat." },
      { title: "Omar Ali Saifuddien Mosque", label: "A city landmark", text: "A landmark of Bandar Seri Begawan, with a bright dome, a lagoon, and a ceremonial barge set beside the city centre." },
      { title: "Ulu Temburong", label: "Into the rainforest", text: "A protected forest landscape in the Temburong district, known for river journeys and canopy views. Visits are typically arranged with local operators." }
    ],
    route: [
      { time: "MORNING", title: "Start at the waterfront", text: "Walk around the city centre and take in the mosque and the lagoon in the softer morning light." },
      { time: "MIDDAY", title: "Cross the river", text: "Explore Kampong Ayer and learn about daily life in the stilt-house community from a local guide." },
      { time: "LATE DAY", title: "Follow the river out", text: "Leave time for a slow boat ride through the waterways and mangroves near the capital." }
    ],
    note: "Dress modestly when visiting religious sites, and check opening hours and visitor guidance before you go. Forest excursions can involve long transfers, so plan them as a separate day."
  },
  {
    slug: "cambodia", name: "Cambodia", flag: "🇰🇭", region: "Mainland Southeast Asia · Indochina",
    capital: "Phnom Penh", languages: "Khmer (official)", currency: "Cambodian riel (KHR)",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/20171126_Angkor_Wat_4712_DxO.jpg/1920px-20171126_Angkor_Wat_4712_DxO.jpg",
    imageCredit: { text: "Photo: Jakub Hałun · CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:20171126_Angkor_Wat_4712_DxO.jpg" },
    intro: "Ancient temple cities, the wide Mekong, and a living Khmer culture make Cambodia a place where history feels close to the everyday.",
    storyHeading: "The past is still part of the present.",
    story: "Cambodia is shaped by the legacy of the Khmer Empire and by the rivers and fertile plains that run through the country. Angkor is its best-known historic landscape, but contemporary Cambodia is also found in Phnom Penh's markets and riverfront, smaller provincial towns, and a strong tradition of music, dance, and craft.",
    highlights: [
      { title: "Angkor Archaeological Park", label: "Khmer heritage", text: "A vast landscape of temples and reservoirs near Siem Reap. Angkor Wat, Bayon, and Ta Prohm each offer a very different way into the site's history." },
      { title: "Phnom Penh riverfront", label: "The capital", text: "The meeting of the Mekong and Tonle Sap gives the capital a lively waterfront, with markets, cafés, and important historic landmarks nearby." },
      { title: "Tonle Sap", label: "A changing lake", text: "Southeast Asia's largest freshwater lake expands and contracts with the seasonal flow of the Mekong, shaping the livelihoods of surrounding communities." }
    ],
    route: [
      { time: "MORNING", title: "Walk the old quarter", text: "Get oriented in Phnom Penh with a gentle walk through the riverside streets and local markets." },
      { time: "MIDDAY", title: "Pause for Khmer cooking", text: "Try a local lunch and look for dishes built around fresh herbs, rice, and the region's freshwater fish." },
      { time: "LATE DAY", title: "Meet the rivers", text: "Return to the waterfront around sunset, when the confluence and promenade become a natural gathering place." }
    ],
    note: "Angkor is an extensive archaeological site: allow more than a quick stop, carry water, and follow posted rules around temples. Use respectful clothing at sacred places."
  },
  {
    slug: "indonesia", name: "Indonesia", flag: "🇮🇩", region: "Island Southeast Asia · Archipelago",
    capital: "Jakarta*", languages: "Indonesian (official)", currency: "Indonesian rupiah (IDR)",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=85",
    intro: "An immense archipelago of volcanoes, coral reefs, and hundreds of local cultures—best explored one island, and one unhurried journey, at a time.",
    storyHeading: "A country measured in islands.",
    story: "Indonesia stretches across thousands of islands between the Indian and Pacific oceans. Its landscapes range from active volcanoes and rice-growing highlands to mangrove forests and coral seas. Bahasa Indonesia connects a multilingual nation, while local languages, food, architecture, and customs vary widely from place to place.",
    highlights: [
      { title: "Borobudur", label: "Stone & story", text: "A monumental Buddhist temple in Central Java, built in terraces and decorated with relief panels that tell stories across its stone walls." },
      { title: "Komodo National Park", label: "Wild islands", text: "A protected island and marine landscape in East Nusa Tenggara, known for Komodo dragons, dry hills, and rich underwater habitats." },
      { title: "Bali's cultural heart", label: "Island traditions", text: "Beyond its beaches, Bali has living temple traditions, craft communities, and a distinctive landscape of villages and terraced fields." }
    ],
    route: [
      { time: "MORNING", title: "Choose one island", text: "Distances are large. Pick one area to explore rather than trying to fit several islands into a short visit." },
      { time: "MIDDAY", title: "Follow a local food trail", text: "Try regional dishes at a market or family-run warung, and ask what is distinctive about the local ingredients." },
      { time: "LATE DAY", title: "Find a landscape viewpoint", text: "End the day somewhere that makes the scale of the archipelago tangible—coast, rice fields, or volcanic foothills." }
    ],
    note: "*Indonesia is developing Nusantara as its new capital; Jakarta remains the seat of government during the transition. Verify current capital arrangements and inter-island transport before booking."
  },
  {
    slug: "laos", name: "Laos", flag: "🇱🇦", region: "Mainland Southeast Asia · Indochina",
    capital: "Vientiane", languages: "Lao (official)", currency: "Lao kip (LAK)",
    image: "https://images.unsplash.com/photo-1555921015-5532091f6026?auto=format&fit=crop&w=1400&q=85",
    intro: "A landlocked country of forested mountains, small river towns, and the ever-present Mekong, where journeys reward a slower pace.",
    storyHeading: "Follow the river. Leave room to pause.",
    story: "Laos is the only landlocked country in Southeast Asia, yet its rivers connect communities across a varied mountain landscape. Theravada Buddhist traditions are visible in temples and daily rituals, while local food, textiles, and festivals reflect the country's many ethnic communities.",
    highlights: [
      { title: "Luang Prabang", label: "Temple town", text: "A historic town at the meeting of the Mekong and Nam Khan rivers, with wooden houses, temple roofs, and a UNESCO-listed historic centre." },
      { title: "Kuang Si Falls", label: "Forest & water", text: "A series of turquoise pools and cascades outside Luang Prabang. Follow marked paths and respect areas closed for conservation." },
      { title: "The Mekong", label: "A regional lifeline", text: "The river shapes daily life and travel in Laos. Riverside markets and boat routes offer a view of how closely communities live with its changing waters." }
    ],
    route: [
      { time: "MORNING", title: "Begin in the old town", text: "Walk the historic streets of Luang Prabang early, when the temple precincts and riverfront are at their quietest." },
      { time: "MIDDAY", title: "Take the road to the falls", text: "Set aside time for Kuang Si and its forest paths, returning to town without rushing the drive." },
      { time: "LATE DAY", title: "Watch the river light change", text: "Find a relaxed place along the Mekong for the evening, then explore the night market at your own pace." }
    ],
    note: "Dress respectfully at temples and ask before photographing people or ceremonies. For remote areas, check transport schedules in advance and allow extra time for road journeys."
  },
  {
    slug: "malaysia", name: "Malaysia", flag: "🇲🇾", region: "Mainland & Island Southeast Asia",
    capital: "Kuala Lumpur", languages: "Malay (official); English widely used", currency: "Malaysian ringgit (MYR)",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=85",
    intro: "A meeting place for cultures and cuisines, Malaysia moves from energetic cities to old trading ports, tropical islands, and ancient forest.",
    storyHeading: "Many influences, one shared table.",
    story: "Malaysia has two main regions: Peninsular Malaysia and the states of Sabah and Sarawak on Borneo, separated by the South China Sea. Malay, Chinese, Indian, Indigenous, and other communities contribute to a rich cultural mix. The country's food, languages, and architecture tell that story in everyday ways.",
    highlights: [
      { title: "George Town", label: "Penang heritage", text: "A UNESCO-listed historic city where shophouses, temples, street art, and a celebrated food scene sit side by side." },
      { title: "Kuala Lumpur", label: "The capital", text: "A fast-moving city of distinct neighbourhoods, major cultural landmarks, leafy parks, and the Petronas Twin Towers." },
      { title: "Sabah & Sarawak", label: "Borneo's wild side", text: "Malaysia's Borneo states offer rainforest, coastal communities, and mountain landscapes, including Mount Kinabalu in Sabah." }
    ],
    route: [
      { time: "MORNING", title: "Start with a local breakfast", text: "Try a kopitiam or market breakfast; menus and morning rituals vary between regions." },
      { time: "MIDDAY", title: "Walk a heritage district", text: "Take time for the details in an old town—shopfronts, places of worship, and small family businesses." },
      { time: "LATE DAY", title: "Eat your way through the evening", text: "Follow the scent of a hawker centre or night market and sample a few dishes rather than settling on one." }
    ],
    note: "Malaysia spans two landmasses, so check internal flight and ferry connections when combining destinations. Respect local customs and dress requirements at religious sites."
  },
  {
    slug: "myanmar", name: "Myanmar", flag: "🇲🇲", region: "Mainland Southeast Asia",
    capital: "Naypyidaw", languages: "Burmese (official)", currency: "Myanmar kyat (MMK)",
    image: "https://images.unsplash.com/photo-1513415564515-763d91423bdd?auto=format&fit=crop&w=1400&q=85",
    intro: "A cultural field note on a country of historic cities, Buddhist art, and many communities—shared with care and context.",
    storyHeading: "A complex history, many voices.",
    story: "Myanmar sits between South and Southeast Asia and is home to a wide range of ethnic communities and languages. Its historic landmarks include the temples of Bagan and the Shwedagon Pagoda in Yangon. Any account of the country should also recognize its recent history and the varied experiences of people across the country.",
    highlights: [
      { title: "Bagan", label: "Historic landscape", text: "Thousands of Buddhist monuments and temples spread across a broad plain beside the Ayeyarwady River, reflecting centuries of religious patronage." },
      { title: "Yangon", label: "City & memory", text: "The country's largest city is known for its colonial-era streets, busy markets, and the gold-covered Shwedagon Pagoda." },
      { title: "Lake Inle", label: "Water communities", text: "A highland lake associated with floating gardens, stilt-house settlements, and distinctive local craft traditions." }
    ],
    route: [
      { time: "READ", title: "Start with local perspectives", text: "Look for writing and reporting by people from Myanmar to understand the country's diverse communities and recent events." },
      { time: "LEARN", title: "Explore the art and history", text: "The country's architecture, textiles, music, and religious art offer a window into many periods and traditions." },
      { time: "CHECK", title: "Review current conditions", text: "Travel access and safety conditions can change quickly and differ by area; consult current official travel advisories before considering any visit." }
    ],
    note: "This page is an educational overview, not a travel-safety assessment. Conflict and other risks can change quickly; check current government advisories and reliable local reporting. Avoid travel to areas under restrictions."
  },
  {
    slug: "philippines", name: "Philippines", flag: "🇵🇭", region: "Island Southeast Asia · Pacific",
    capital: "Manila", languages: "Filipino & English (official)", currency: "Philippine peso (PHP)",
    image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1400&q=85",
    intro: "A vast island nation where volcanic peaks, coral seas, and lively neighbourhoods meet a warm, expressive culture.",
    storyHeading: "An archipelago with a thousand horizons.",
    story: "The Philippines is made up of more than 7,600 islands, grouped into Luzon, the Visayas, and Mindanao. Filipino and English are official languages, while many regional languages are spoken across the islands. Centuries of exchange have shaped the country's food, music, festivals, and architecture.",
    highlights: [
      { title: "Palawan", label: "Limestone & sea", text: "An island province of dramatic karst cliffs, clear-water lagoons, and protected marine areas. El Nido and Coron are well-known starting points." },
      { title: "Vigan", label: "A historic street", text: "A northern city whose preserved historic centre reflects centuries of local, Asian, and Spanish-era influences." },
      { title: "Ifugao rice terraces", label: "Living landscape", text: "Mountain terraces built and maintained by Ifugao communities, part of a landscape shaped by generations of agricultural knowledge." }
    ],
    route: [
      { time: "MORNING", title: "Meet the city", text: "In Manila, explore one neighbourhood at a time and make space for a market breakfast or local café." },
      { time: "MIDDAY", title: "Follow a food trail", text: "Try a mix of regional dishes and snacks; Filipino cooking varies from island to island." },
      { time: "LATE DAY", title: "Plan the next island slowly", text: "Check ferry and flight connections carefully. Weather and distance can change how long inter-island journeys take." }
    ],
    note: "Island-hopping takes more planning than a map suggests. Check weather and transport advisories, follow marine protected-area rules, and leave buffer time between connections."
  },
  {
    slug: "singapore", name: "Singapore", flag: "🇸🇬", region: "Island Southeast Asia · City-state",
    capital: "Singapore", languages: "English, Malay, Mandarin & Tamil (official)", currency: "Singapore dollar (SGD)",
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1400&q=85",
    intro: "A compact city-state where lush gardens, bold architecture, and neighbourhood food traditions are never far apart.",
    storyHeading: "A whole world on one small island.",
    story: "Singapore grew from a port city into a densely connected global hub. Its four official languages reflect a multicultural society, and neighbourhoods such as Chinatown, Kampong Glam, and Little India each hold distinct histories. Public gardens and a lively hawker culture are part of the city's everyday character.",
    highlights: [
      { title: "Gardens by the Bay", label: "A city in bloom", text: "A large waterfront garden with conservatories and the Supertree Grove, showing Singapore's ambition to bring greenery into the city." },
      { title: "The hawker centres", label: "Food, together", text: "Community dining spaces where generations of cooks serve dishes from Singapore's Chinese, Malay, Indian, and other culinary traditions." },
      { title: "Kampong Glam", label: "Stories in the streets", text: "A historic district around Sultan Mosque, with textile shops, cafés, and independent design stores along its lanes." }
    ],
    route: [
      { time: "MORNING", title: "Walk a heritage neighbourhood", text: "Choose one district and explore its small streets, places of worship, and local shops on foot." },
      { time: "MIDDAY", title: "Order lunch at a hawker centre", text: "Pick a busy stall, follow local queues, and return your tray according to the centre's guidelines." },
      { time: "LATE DAY", title: "Take the garden route", text: "Finish with a walk through the Botanic Gardens or the waterfront gardens as the city cools." }
    ],
    note: "Singapore is easy to navigate by public transport. Be mindful of posted rules in public spaces, and check attraction opening hours as some sites require advance booking."
  },
  {
    slug: "thailand", name: "Thailand", flag: "🇹🇭", region: "Mainland Southeast Asia · Indochina",
    capital: "Bangkok", languages: "Thai (official)", currency: "Thai baht (THB)",
    image: "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1400&q=85",
    intro: "A country of vivid contrasts: temple courtyards and night markets, northern hills, river cities, and tropical shores.",
    storyHeading: "Let the day unfold one neighborhood at a time.",
    story: "Thailand's regions each have their own food, landscapes, and traditions. Bangkok is a major hub of temples, canals, and street life; the north is known for mountain scenery and craft traditions; the south reaches into the Andaman Sea and Gulf of Thailand. Buddhist practice is part of public life, alongside many local communities and beliefs.",
    highlights: [
      { title: "Bangkok's old city", label: "Temple & river", text: "The historic centre sits beside the Chao Phraya, with major temple complexes, markets, and ferry routes across the water." },
      { title: "Ayutthaya", label: "Former capital", text: "The ruins of the old Siamese capital form a UNESCO-listed historic park just north of Bangkok." },
      { title: "Chiang Mai", label: "Northern character", text: "A northern city known for its old walled centre, temple architecture, surrounding mountains, and craft and food scenes." }
    ],
    route: [
      { time: "MORNING", title: "Start beside the river", text: "Take a ferry or walk along the Chao Phraya and visit a temple during cooler morning hours." },
      { time: "MIDDAY", title: "Take a market break", text: "Find a local lunch spot and try a regional dish; menus often change with the season and neighbourhood." },
      { time: "LATE DAY", title: "Leave space for the evening", text: "Explore a night market or riverside area without overplanning—the small detours are often the memorable part." }
    ],
    note: "Temples are active religious places: dress modestly, remove shoes where requested, and follow posted photography rules. Check seasonal weather and local transport before day trips."
  },
  {
    slug: "timor-leste", name: "Timor-Leste", flag: "🇹🇱", region: "Island Southeast Asia · Timor",
    capital: "Dili", languages: "Tetum & Portuguese (official)", currency: "US dollar (USD)",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1400&q=85",
    intro: "Southeast Asia's newest ASEAN member pairs rugged mountains and quiet shores with a young nation proud of its language and resilience.",
    storyHeading: "A young country with deep roots.",
    story: "Timor-Leste occupies the eastern half of Timor island and became independent in 2002. Its culture brings together Austronesian and Portuguese influences, with Tetum and Portuguese as official languages. The country joined ASEAN in October 2025, becoming the association's eleventh member.",
    highlights: [
      { title: "Dili waterfront", label: "The capital by the sea", text: "The capital sits between a mountain backdrop and the water, with markets, cafés, and the Cristo Rei statue along the coast." },
      { title: "Atauro Island", label: "Life on the water", text: "A mountainous island north of Dili, known for community-based tourism, clear waters, and a remarkable diversity of reef life." },
      { title: "Coffee highlands", label: "From mountain farms", text: "Coffee-growing areas in the highlands show how farming, forest, and community life intersect in Timor-Leste." }
    ],
    route: [
      { time: "MORNING", title: "Begin along Dili's coast", text: "Walk the waterfront early and visit Cristo Rei when the air is cooler." },
      { time: "MIDDAY", title: "Meet the local food scene", text: "Try a simple meal in town and look for coffee from Timor-Leste's highland growing regions." },
      { time: "LATE DAY", title: "Look toward the hills", text: "Find a viewpoint over the city and coastline, or plan a separate day for a community-led highland visit." }
    ],
    note: "Timor-Leste's transport infrastructure is still developing. Check current road conditions, ferry schedules, and local guidance before travelling beyond Dili; arrange visits with reputable local operators."
  },
  {
    slug: "vietnam", name: "Vietnam", flag: "🇻🇳", region: "Mainland Southeast Asia · Indochina",
    capital: "Hanoi", languages: "Vietnamese (official)", currency: "Vietnamese dong (VND)",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1400&q=85",
    intro: "From limestone bays to lantern-lit streets and highland terraces, Vietnam is a long, varied journey with a vibrant food culture.",
    storyHeading: "A long country, best taken in chapters.",
    story: "Vietnam stretches along the eastern edge of mainland Southeast Asia. Its regions have distinct climates, cuisines, and histories—from Hanoi and the northern highlands to the central coast and the Mekong Delta. Vietnamese is the official language, and the country's markets and street kitchens are an essential part of daily life.",
    highlights: [
      { title: "Hanoi's old quarter", label: "The northern capital", text: "A dense web of historic streets, markets, lakes, and small food stalls that rewards slow exploration on foot." },
      { title: "Hoi An", label: "Central coast", text: "A historic trading port with lantern-lit streets, preserved architecture, and a cultural mix shaped by centuries of exchange." },
      { title: "Ha Long Bay", label: "Limestone waters", text: "A seascape of limestone karsts and sheltered bays in the Gulf of Tonkin, best approached with a responsible, conservation-minded operator." }
    ],
    route: [
      { time: "MORNING", title: "Find a local breakfast", text: "Start with a bowl of pho or another regional breakfast and watch the city ease into its day." },
      { time: "MIDDAY", title: "Wander without a checklist", text: "Explore a historic district, pause for iced coffee, and let the small street scenes set the pace." },
      { time: "LATE DAY", title: "Take the long view", text: "Choose a lake, riverfront, or neighbourhood café for a quiet end to the day." }
    ],
    note: "Vietnam is long and distances can be deceptive. Choose fewer stops, use licensed transport, and check weather conditions before coastal or mountain excursions."
  }
];

const slug = document.body.dataset.countryPage;
const country = countryDetails.find((item) => item.slug === slug);

if (!country) {
  throw new Error(`No country page data found for "${slug}".`);
}

function setText(id, value) {
  document.getElementById(id).textContent = value;
}

function appendFact(label, value) {
  const fact = document.createElement("div");
  fact.className = "detail-fact";
  const factLabel = document.createElement("span");
  factLabel.textContent = label;
  const factValue = document.createElement("strong");
  factValue.textContent = value;
  fact.append(factLabel, factValue);
  document.getElementById("detail-facts").appendChild(fact);
}

function appendHighlight(highlight, index) {
  const article = document.createElement("article");
  article.className = "highlight-card";
  const number = document.createElement("span");
  number.className = "highlight-number";
  number.textContent = `0${index + 1}`;
  const label = document.createElement("p");
  label.className = "highlight-label";
  label.textContent = highlight.label;
  const title = document.createElement("h3");
  title.textContent = highlight.title;
  const description = document.createElement("p");
  description.textContent = highlight.text;
  article.append(number, label, title, description);
  document.getElementById("detail-highlights").appendChild(article);
}

function appendRouteStop(stop, index) {
  const item = document.createElement("article");
  item.className = "route-stop";
  const number = document.createElement("span");
  number.className = "route-number";
  number.textContent = String(index + 1).padStart(2, "0");
  const time = document.createElement("span");
  time.className = "route-time";
  time.textContent = stop.time;
  const title = document.createElement("h3");
  title.textContent = stop.title;
  const description = document.createElement("p");
  description.textContent = stop.text;
  item.append(number, time, title, description);
  document.getElementById("detail-route").appendChild(item);
}

function makeCountryLink(item, label, direction) {
  const link = document.createElement("a");
  link.className = `country-step ${direction}`;
  link.href = `${item.slug}.html`;
  const directionLabel = document.createElement("span");
  directionLabel.textContent = label;
  const name = document.createElement("strong");
  name.textContent = item.name;
  const arrow = document.createElement("span");
  arrow.className = "step-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = direction === "previous" ? "←" : "→";
  link.append(directionLabel, name, arrow);
  return link;
}

document.title = `${country.name} — ASEAN Field Guide`;
setText("detail-crumb", country.name);
setText("detail-number", `${String(countryDetails.indexOf(country) + 1).padStart(2, "0")} / 11`);
setText("detail-flag", country.flag);
setText("detail-region", country.region);
setText("detail-title", country.name);
setText("detail-intro", country.intro);
setText("detail-capital", country.capital);
setText("story-heading", country.storyHeading);
setText("story-copy", country.story);
setText("detail-note", country.note);

const heroImage = document.getElementById("detail-image");
heroImage.style.backgroundImage = `linear-gradient(180deg, rgba(10,31,26,.05), rgba(10,31,26,.35)), url("${country.image}")`;
heroImage.setAttribute("aria-label", `Landscape photograph representing ${country.name}`);
const photoCaption = document.querySelector(".detail-photo-caption");
if (country.imageCredit) {
  const creditLink = document.createElement("a");
  creditLink.href = country.imageCredit.url;
  creditLink.target = "_blank";
  creditLink.rel = "noreferrer";
  creditLink.textContent = country.imageCredit.text;
  photoCaption.replaceChildren(creditLink);
}

appendFact("Capital", country.capital);
appendFact("Languages", country.languages);
appendFact("Currency", country.currency);
country.highlights.forEach(appendHighlight);
country.route.forEach(appendRouteStop);

const currentIndex = countryDetails.indexOf(country);
const previous = countryDetails[(currentIndex - 1 + countryDetails.length) % countryDetails.length];
const next = countryDetails[(currentIndex + 1) % countryDetails.length];
const pagination = document.getElementById("detail-pagination");
pagination.append(
  makeCountryLink(previous, "PREVIOUS COUNTRY", "previous"),
  makeCountryLink(next, "NEXT COUNTRY", "next")
);
