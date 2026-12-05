const countries = [
  {
    name: "Brunei",
    flag: "🇧🇳",
    capital: "Bandar Seri Begawan",
    region: "Borneo",
    group: "island",
    description: "A peaceful sultanate on Borneo, with gilded mosques, quiet waterways, and protected rainforest at its heart.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Kampong_Ayer%2C_Brunei_in_January_2026_%28DSCF1416%29.jpg/1920px-Kampong_Ayer%2C_Brunei_in_January_2026_%28DSCF1416%29.jpg",
    imageCredit: "Photo: Yu Chu Chin · CC BY-SA 4.0",
  },
  {
    name: "Cambodia",
    flag: "🇰🇭",
    capital: "Phnom Penh",
    region: "Indochina",
    group: "mainland",
    description: "Ancient Khmer heritage lives on in Cambodia's temple cities, the flow of the Mekong, and the lively streets of Phnom Penh.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/20171126_Angkor_Wat_4712_DxO.jpg/1920px-20171126_Angkor_Wat_4712_DxO.jpg",
    imageCredit: "Photo: Jakub Hałun · CC BY-SA 4.0",
  },
  {
    name: "Indonesia",
    flag: "🇮🇩",
    capital: "Jakarta",
    region: "Island Southeast Asia",
    group: "island",
    description: "An immense archipelago of volcanoes, coral reefs, forest, and distinct cultures spread across thousands of islands.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Laos",
    flag: "🇱🇦",
    capital: "Vientiane",
    region: "Indochina",
    group: "mainland",
    description: "A land of misty mountains and Mekong riverside towns, where Buddhist traditions shape a slower rhythm of life.",
    image: "https://images.unsplash.com/photo-1555921015-5532091f6026?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Malaysia",
    flag: "🇲🇾",
    capital: "Kuala Lumpur",
    region: "Peninsular & Borneo",
    group: "island",
    description: "A meeting of cultures, kitchens, and landscapes—from the energy of Kuala Lumpur to ancient rainforest and island shores.",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Myanmar",
    flag: "🇲🇲",
    capital: "Naypyidaw",
    region: "Mainland Southeast Asia",
    group: "mainland",
    description: "A land of remarkable craft and heritage, from the temples of Bagan to highland communities and broad river plains.",
    image: "https://images.unsplash.com/photo-1513415564515-763d91423bdd?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Philippines",
    flag: "🇵🇭",
    capital: "Manila",
    region: "Island Southeast Asia",
    group: "island",
    description: "More than seven thousand islands hold vivid festivals, volcanic peaks, turquoise coves, and a rich mix of local cultures.",
    image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Singapore",
    flag: "🇸🇬",
    capital: "Singapore",
    region: "Island Southeast Asia",
    group: "island",
    description: "A garden city where striking architecture, green spaces, and a world of food traditions meet on a compact island.",
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Thailand",
    flag: "🇹🇭",
    capital: "Bangkok",
    region: "Indochina",
    group: "mainland",
    description: "Temple courtyards, northern hills, night markets, and tropical shores make Thailand a place of endless contrasts.",
    image: "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Timor-Leste",
    flag: "🇹🇱",
    capital: "Dili",
    region: "Island Southeast Asia",
    group: "island",
    description: "Southeast Asia's newest ASEAN member is a young nation of dramatic coastlines, mountain villages, and a resilient culture.",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Vietnam",
    flag: "🇻🇳",
    capital: "Hanoi",
    region: "Indochina",
    group: "mainland",
    description: "From limestone bays to lantern-lit streets and terraced highlands, Vietnam's landscapes are matched by its vibrant food culture.",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=900&q=80"
  }
];

const grid = document.getElementById("country-grid");
const search = document.getElementById("country-search");
const emptyState = document.getElementById("empty-state");
const filterButtons = Array.from(document.querySelectorAll(".filter-chip"));
const nav = document.querySelector(".site-nav");
const menuButton = document.querySelector(".menu-button");
let selectedRegion = "all";

function renderCountries() {
  const term = search.value.trim().toLowerCase();
  const visibleCountries = countries.filter((country) => {
    const matchesText = `${country.name} ${country.capital} ${country.region}`.toLowerCase().includes(term);
    return matchesText && (selectedRegion === "all" || country.group === selectedRegion);
  });

  grid.replaceChildren();
  visibleCountries.forEach((country, index) => {
    const card = document.createElement("a");
    card.className = "country-card";
    card.href = `${country.name.toLowerCase().replaceAll(" ", "-")}.html`;
    card.setAttribute("aria-label", `Explore ${country.name}, capital ${country.capital}`);
    card.style.animationDelay = `${Math.min(index, 7) * 45}ms`;
    card.innerHTML = `
      <div class="country-photo">
        <img src="${country.image}" alt="" loading="lazy">
        <span class="country-number">${String(countries.indexOf(country) + 1).padStart(2, "0")} / 11</span>
        <span class="country-flag" aria-hidden="true">${country.flag}</span>
        ${country.imageCredit ? `<span class="country-image-credit">${country.imageCredit}</span>` : ""}
        <div class="photo-caption">
          <span>${country.region}</span>
          <h3>${country.name}</h3>
        </div>
      </div>
      <div class="country-info">
        <p class="country-capital"><span>START HERE</span>${country.capital}</p>
        <span class="country-arrow" aria-hidden="true">↗</span>
      </div>`;
    grid.appendChild(card);
  });
  emptyState.hidden = visibleCountries.length > 0;
}

search.addEventListener("input", renderCountries);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedRegion = button.dataset.region;
    filterButtons.forEach((filterButton) => {
      const active = filterButton === button;
      filterButton.classList.toggle("active", active);
      filterButton.setAttribute("aria-pressed", String(active));
    });
    renderCountries();
  });
});

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    search.focus();
  }
});

renderCountries();
