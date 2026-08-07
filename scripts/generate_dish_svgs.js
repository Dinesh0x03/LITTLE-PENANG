const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '..', 'src', 'assets', 'dishes');
const pubDir = path.join(__dirname, '..', 'public', 'assets', 'dishes');

if (!fs.existsSync(srcDir)) fs.mkdirSync(srcDir, { recursive: true });
if (!fs.existsSync(pubDir)) fs.mkdirSync(pubDir, { recursive: true });

const dishes = [
  { id: 'salt-pepper-dishes', name: 'Salt & Pepper Dishes', type: 'wok', primaryColor: '#d97706', accentColor: '#ef4444', desc: 'Crispy fried chicken & tofu tossed with chilies & garlic' },
  { id: 'sweet-sour-dishes', name: 'Sweet & Sour Dishes', type: 'wok', primaryColor: '#dc2626', accentColor: '#f59e0b', desc: 'Glossy red sweet & sour glaze with pineapple' },
  { id: 'sweet-chilli-dishes', name: 'Sweet & Chilli Dishes', type: 'wok', primaryColor: '#ea580c', accentColor: '#fbbf24', desc: 'Golden chicken in sticky sweet chili glaze' },
  { id: 'make-a-meal', name: 'Make a Meal', type: 'rice', primaryColor: '#f59e0b', accentColor: '#10b981', desc: 'Steamed rice or noodles meal combo' },
  { id: 'sambal-style', name: 'Sambal Style', type: 'wok', primaryColor: '#991b1b', accentColor: '#f97316', desc: 'Rich Malaysian red chili sambal stir-fry' },
  { id: 'singapore-style', name: 'Singapore Style', type: 'noodle', primaryColor: '#eab308', accentColor: '#ef4444', desc: 'Curry-infused vermicelli with prawns' },
  { id: 'chicken-katsu-rice-meal', name: 'Chicken Katsu Rice Meal', type: 'plate', primaryColor: '#d97706', accentColor: '#92400e', desc: 'Crispy panko chicken cutlet over rice' },
  { id: 'noodle-soup', name: 'Noodle Soup', type: 'soup', primaryColor: '#0284c7', accentColor: '#10b981', desc: 'Steaming clear noodle soup with spring onions' },
  { id: 'noodle-base', name: 'Noodle Base', type: 'noodle', primaryColor: '#ca8a04', accentColor: '#ea580c', desc: 'Wok-tossed egg noodles & rice noodles' },
  { id: 'teh-tarik', name: 'Teh Tarik', type: 'drink', primaryColor: '#b45309', accentColor: '#fef3c7', desc: 'Traditional pulled tea with frothy foam' },
  { id: 'iced-lemon-tea', name: 'Iced Lemon Tea (Teh O Limau)', type: 'drink', primaryColor: '#d97706', accentColor: '#facc15', desc: 'Refreshing black tea with fresh lime' },
  { id: 'peach-iced-tea', name: 'Peach Iced Tea', type: 'drink', primaryColor: '#f97316', accentColor: '#fed7aa', desc: 'Black tea with peach syrup & lime' },
  { id: 'white-coffee', name: 'White Coffee', type: 'drink', primaryColor: '#78350f', accentColor: '#fef3c7', desc: 'Ipoh white coffee with smooth milk foam' },
  { id: 'milo', name: 'Milo', type: 'drink', primaryColor: '#581c87', accentColor: '#ca8a04', desc: 'Hot or iced chocolate malt beverage' },
  { id: 'milo-snow', name: 'Milo Snow', type: 'drink', primaryColor: '#6b21a8', accentColor: '#ffffff', desc: 'Milo topped with sweet whipped cream' },
  { id: 'milo-dinosaur', name: 'Milo Dinosaur', type: 'drink', primaryColor: '#3b0764', accentColor: '#a16207', desc: 'Iced Milo with heavy Milo powder mountain' },
  { id: 'kids-meal-combo', name: 'Kids Meal Combo', type: 'plate', primaryColor: '#f59e0b', accentColor: '#ef4444', desc: 'Chicken nuggets, rice & golden chips' },
  { id: 'prawn-crackers', name: 'Prawn Crackers', type: 'snack', primaryColor: '#fda4af', accentColor: '#f43f5e', desc: 'Light & crispy pink prawn crackers' },
  { id: 'crispy-wonton', name: 'Crispy Won Ton', type: 'snack', primaryColor: '#f59e0b', accentColor: '#dc2626', desc: 'Golden fried prawn & chicken dumplings' },
  { id: 'prawn-on-toast', name: 'Prawn on Toast', type: 'snack', primaryColor: '#d97706', accentColor: '#fef08a', desc: 'Crispy sesame toast with prawn paste' },
  { id: 'crab-claws', name: 'Crab Claws', type: 'snack', primaryColor: '#e11d48', accentColor: '#fde047', desc: 'Golden breaded crab claw appetizers' },
  { id: 'curry-fish-balls', name: 'Curry Fish Balls', type: 'soup', primaryColor: '#eab308', accentColor: '#ca8a04', desc: 'Bouncy fish balls in aromatic curry sauce' },
  { id: 'octopus-balls', name: 'Octopus Balls', type: 'snack', primaryColor: '#854d0e', accentColor: '#fef08a', desc: 'Takoyaki balls with teriyaki & mayo' },
  { id: 'satay-skewers', name: 'Satay Skewers (3)', type: 'skewers', primaryColor: '#b45309', accentColor: '#f59e0b', desc: 'Grilled satay skewers with peanut sauce' },
  { id: 'prawn-rolls', name: 'Prawn Rolls', type: 'snack', primaryColor: '#ea580c', accentColor: '#fef08a', desc: 'Crispy golden battered prawn rolls' },
  { id: 'chicken-balls', name: 'Chicken Balls', type: 'snack', primaryColor: '#f59e0b', accentColor: '#dc2626', desc: 'Golden fried chicken balls & sweet sour dip' },
  { id: 'plain-chips', name: 'Plain Chips', type: 'snack', primaryColor: '#eab308', accentColor: '#fef3c7', desc: 'Classic crispy golden potato chips' },
  { id: 'salt-pepper-chips', name: 'Salt & Pepper Chips', type: 'snack', primaryColor: '#d97706', accentColor: '#ef4444', desc: 'Crispy chips with salt, pepper & chilies' },
  { id: 'hoi-nam-chicken-rice', name: 'Hoi Nam Chicken Rice', type: 'rice', primaryColor: '#fef08a', accentColor: '#dc2626', desc: 'Poached chicken with ginger & chili paste' },
  { id: 'traditional-nasi-lemak', name: 'Nasi Lemak', type: 'rice', primaryColor: '#dc2626', accentColor: '#10b981', desc: 'Coconut rice with sambal, fried chicken & egg' },
  { id: 'malaysian-curry', name: 'Malaysian Curry', type: 'soup', primaryColor: '#d97706', accentColor: '#ef4444', desc: 'Rich coconut curry served with rice' },
  { id: 'curry-laksa', name: 'Curry Laksa', type: 'soup', primaryColor: '#ea580c', accentColor: '#fef08a', desc: 'Penang curry laksa with prawns & tofu' },
  { id: 'melayuri-mee-goreng', name: 'Melayuri Mee Goreng', type: 'noodle', primaryColor: '#991b1b', accentColor: '#f59e0b', desc: 'Spicy fried hawker noodles with soy' },
  { id: 'malaysian-fried-rice', name: 'Malaysian Fried Rice', type: 'rice', primaryColor: '#d97706', accentColor: '#10b981', desc: 'Savory fried rice with egg & vegetables' },
  { id: 'penang-char-kuay-teow', name: 'Penang Char Kuay Teow', type: 'noodle', primaryColor: '#78350f', accentColor: '#ef4444', desc: 'Smoky wok-hei flat rice noodles' },
  { id: 'malays-roti-canai-roll', name: 'Malays Roti Canai Roll', type: 'snack', primaryColor: '#f59e0b', accentColor: '#b45309', desc: 'Flaky roti roll with curry dip' },
  { id: 'roti-canai-roll', name: 'Roti Canai Roll', type: 'snack', primaryColor: '#d97706', accentColor: '#fef08a', desc: 'Malaysian roti roll with peanut curry' },
  { id: 'boiled-rice', name: 'Boiled Rice', type: 'rice', primaryColor: '#ffffff', accentColor: '#6b7280', desc: 'Steamed white white rice' },
  { id: 'coconut-rice', name: 'Coconut Rice', type: 'rice', primaryColor: '#fef3c7', accentColor: '#10b981', desc: 'Fragrant coconut-infused rice' },
  { id: 'egg-fried-rice', name: 'Egg Fried Rice', type: 'rice', primaryColor: '#fde047', accentColor: '#10b981', desc: 'Fluffy fried rice with scrambled egg' },
  { id: 'salt-pepper-veg-fritter', name: 'Salt & Pepper Veg Fritter', type: 'snack', primaryColor: '#16a34a', accentColor: '#ef4444', desc: 'Crispy vegetable fritter with garlic' },
  { id: 'aromatic-crispy-veg-duck', name: 'Aromatic Crispy Veg Duck', type: 'plate', primaryColor: '#78350f', accentColor: '#16a34a', desc: 'Shredded veg duck with hoisin & cucumber' },
  { id: 'fried-veg-dumplings', name: 'Fried Veg Dumplings', type: 'snack', primaryColor: '#15803d', accentColor: '#f59e0b', desc: 'Golden pan-fried vegetable dumplings' },
  { id: 'fried-veg-spring-rolls', name: 'Fried Veg Spring Rolls', type: 'snack', primaryColor: '#16a34a', accentColor: '#facc15', desc: 'Crispy spring rolls with vegetable filling' },
  { id: 'fried-veg-curry-puff', name: 'Fried Veg Curry Puff', type: 'snack', primaryColor: '#ca8a04', accentColor: '#15803d', desc: 'Flaky pastry stuffed with potato curry' }
];

function generateSVG(d) {
  const isDrink = d.type === 'drink';
  const isNoodle = d.type === 'noodle' || d.type === 'soup';
  const isRice = d.type === 'rice';
  const isSkewers = d.type === 'skewers';

  return `<svg width="400" height="300" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="bgGrad_${d.id}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#1e293b"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </radialGradient>
      <radialGradient id="dishGlow_${d.id}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${d.primaryColor}" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="${d.primaryColor}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="plateGrad_${d.id}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#334155"/>
        <stop offset="100%" stop-color="#1e293b"/>
      </linearGradient>
      <filter id="shadow_${d.id}" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#000000" flood-opacity="0.4"/>
      </filter>
    </defs>

    <!-- Background -->
    <rect width="400" height="300" fill="url(#bgGrad_${d.id})"/>
    <circle cx="200" cy="150" r="140" fill="url(#dishGlow_${d.id})"/>

    <!-- Plate / Bowl Base -->
    <ellipse cx="200" cy="160" rx="130" ry="85" fill="url(#plateGrad_${d.id})" stroke="#475569" stroke-width="2" filter="url(#shadow_${d.id})"/>
    <ellipse cx="200" cy="160" rx="110" ry="70" fill="#0f172a" stroke="#334155" stroke-width="1.5"/>

    <!-- Food Graphic Elements -->
    ${isDrink ? `
      <!-- Drink Glass -->
      <path d="M160 90 L170 200 C170 210 230 210 230 200 L240 90 Z" fill="${d.primaryColor}" opacity="0.85" />
      <!-- Drink Foam / Top -->
      <ellipse cx="200" cy="90" rx="40" ry="12" fill="${d.accentColor}" opacity="0.9" />
      <!-- Straw or Cubes -->
      <rect x="205" y="50" width="6" height="70" rx="3" fill="#ffffff" opacity="0.8" transform="rotate(15 205 50)" />
    ` : isSkewers ? `
      <!-- Satay Sticks -->
      <line x1="120" y1="180" x2="260" y2="110" stroke="#78350f" stroke-width="4" stroke-linecap="round" />
      <line x1="130" y1="190" x2="270" y2="120" stroke="#78350f" stroke-width="4" stroke-linecap="round" />
      <line x1="140" y1="200" x2="280" y2="130" stroke="#78350f" stroke-width="4" stroke-linecap="round" />
      <!-- Grilled Pieces -->
      <circle cx="170" cy="155" r="14" fill="${d.primaryColor}" />
      <circle cx="200" cy="140" r="14" fill="${d.accentColor}" />
      <circle cx="230" cy="125" r="14" fill="${d.primaryColor}" />
      <circle cx="180" cy="165" r="14" fill="${d.accentColor}" />
      <circle cx="210" cy="150" r="14" fill="${d.primaryColor}" />
      <circle cx="240" cy="135" r="14" fill="${d.accentColor}" />
    ` : isNoodle ? `
      <!-- Noodle strands & Soup Broth -->
      <ellipse cx="200" cy="160" rx="90" ry="55" fill="${d.primaryColor}" opacity="0.8" />
      <path d="M140 160 Q170 140 200 160 T260 160" stroke="${d.accentColor}" stroke-width="4" fill="none" />
      <path d="M150 170 Q180 150 210 170 T250 170" stroke="#fef08a" stroke-width="3" fill="none" />
      <path d="M145 150 Q175 130 205 150 T245 150" stroke="${d.accentColor}" stroke-width="3" fill="none" />
      <!-- Garnishes -->
      <circle cx="170" cy="150" r="6" fill="#10b981" />
      <circle cx="220" cy="165" r="5" fill="#ef4444" />
      <circle cx="190" cy="170" r="7" fill="#facc15" />
    ` : isRice ? `
      <!-- Rice Mound -->
      <ellipse cx="200" cy="160" rx="80" ry="50" fill="${d.primaryColor}" />
      <circle cx="180" cy="145" r="5" fill="#ffffff" />
      <circle cx="200" cy="140" r="5" fill="#ffffff" />
      <circle cx="220" cy="148" r="5" fill="#ffffff" />
      <circle cx="190" cy="160" r="5" fill="#ffffff" />
      <circle cx="210" cy="165" r="5" fill="#ffffff" />
      <!-- Side Sambal / Protein -->
      <ellipse cx="240" cy="170" rx="25" ry="15" fill="${d.accentColor}" />
      <circle cx="150" cy="165" r="12" fill="#facc15" />
    ` : `
      <!-- General Dish / Wok / Fritter / Snack -->
      <ellipse cx="200" cy="160" rx="85" ry="50" fill="${d.primaryColor}" />
      <circle cx="160" cy="150" r="16" fill="${d.accentColor}" />
      <circle cx="200" cy="140" r="18" fill="${d.primaryColor}" stroke="${d.accentColor}" stroke-width="2" />
      <circle cx="235" cy="155" r="15" fill="${d.accentColor}" />
      <circle cx="180" cy="170" r="14" fill="${d.accentColor}" />
      <circle cx="215" cy="175" r="12" fill="${d.primaryColor}" />
    `}

    <!-- Steam Lines -->
    <path d="M180 110 Q175 95 185 80" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.5" />
    <path d="M200 105 Q205 90 195 75" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.6" />
    <path d="M220 110 Q215 95 225 80" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.5" />

    <!-- Dish Title Badge Overlay -->
    <rect x="20" y="240" width="360" height="46" rx="8" fill="#0f172a" opacity="0.9" stroke="#334155" stroke-width="1.5" />
    <text x="200" y="260" text-anchor="middle" fill="#f8fafc" font-family="sans-serif" font-size="14" font-weight="bold">${d.name}</text>
    <text x="200" y="276" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="10">${d.desc}</text>
  </svg>`;
}

dishes.forEach(d => {
  const svgContent = generateSVG(d);
  fs.writeFileSync(path.join(srcDir, `${d.id}.svg`), svgContent, 'utf8');
  fs.writeFileSync(path.join(pubDir, `${d.id}.svg`), svgContent, 'utf8');
});

console.log(`Successfully generated ${dishes.length} individual SVG dish images!`);
