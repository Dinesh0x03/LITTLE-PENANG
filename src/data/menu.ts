import { MenuItem } from '../types/menu';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'salt-pepper-dishes',
    name: 'Salt & Pepper Dishes',
    price: 8.99,
    desc: 'Stir-fried with onions, carrots, fresh chili, seasoned with a salt and pepper blend. Options: Chicken / Tofu (+£1 for Prawn/Squid).',
    image: 'dish_salt_pepper.png',
    category: 'Main Course',
    spicy: true,
    popular: true
  },
  {
    id: 'sweet-sour-dishes',
    name: 'Sweet & Sour Dishes',
    price: 8.99,
    desc: 'Juicy and tender pieces of meat or seafood, stir-fried with onion and pineapple in a tangy sweet and sour sauce. Options: Chicken / Tofu (+£1 for Prawn/Squid).',
    image: 'dish_sweet_sour.png',
    category: 'Main Course',
    spicy: false,
    popular: true
  },
  {
    id: 'sweet-chilli-dishes',
    name: 'Sweet & Chilli Dishes',
    price: 8.99,
    desc: 'Stir-fried with onions, carrots, and fresh chili in a delicious sweet chili sauce. Options: Chicken / Tofu (+£1 for Prawn/Squid).',
    image: 'dish_sweet_sour.png',
    category: 'Main Course',
    spicy: true,
    popular: true
  },
  {
    id: 'make-a-meal',
    name: 'Make a Meal',
    price: 9.99,
    desc: 'Boiled rice / plain noodles. Options: +£3 with egg fried rice/beans sprouts noodles.',
    image: 'dish_chicken_rice.png',
    category: 'Main Course',
    spicy: false,
    popular: false
  },
  {
    id: 'sambal-style',
    name: 'Sambal Style',
    price: 8.99,
    desc: 'Stir-fried with onions, carrots, and fresh chili in a rich Sambal chili sauce. Options: Chicken / Beef / Tofu (+£1 for Prawn/Mixed).',
    image: 'dish_sambal.png',
    category: 'Main Course',
    spicy: true,
    popular: true
  },
  {
    id: 'singapore-style',
    name: 'Singapore Style',
    price: 8.99,
    desc: 'Stir-fried with onions, carrots, and fresh chili in a fragrant Singapore curry paste. Options: Rice / Noodles / Vermicelli - Choice: Chicken / Beef / Tofu (+£1 for Prawn/Mixed).',
    image: 'dish_ckw.png',
    category: 'Main Course',
    spicy: true,
    popular: true
  },
  {
    id: 'chicken-katsu-rice-meal',
    name: 'Chicken Katsu Rice Meal',
    price: 12.99,
    desc: 'Fried chicken cutlet with crispy batter, served with boiled rice and choice of curry, sweet chili, teriyaki, or sweet & sour sauce.',
    image: 'dish_katsu.png',
    category: 'Main Course',
    spicy: false,
    popular: true
  },
  {
    id: 'noodle-soup',
    name: 'Noodle Soup',
    price: 11.99,
    desc: 'Topped with spring onions and sesame oil, served with your choice of noodles and protein.',
    image: 'dish_wontons.png',
    category: 'Main Course',
    spicy: false,
    popular: true
  },
  {
    id: 'noodle-base',
    name: 'Noodle Base',
    price: 6.99,
    desc: 'Choice of: Egg noodles / Flat rice noodles / Vermicelli. Options: Chicken / Beef / Prawn & Fish Balls / Tofu & Veg.',
    image: 'dish_ckw.png',
    category: 'Main Course',
    spicy: false,
    popular: false
  },
  {
    id: 'teh-tarik',
    name: 'Teh Tarik',
    price: 6.49,
    desc: 'Indian-style hot drink made from black tea with condensed and evaporated milk.',
    image: 'dish_teh_tarik.png',
    category: 'Drinks',
    spicy: false,
    popular: true
  },
  {
    id: 'iced-lemon-tea',
    name: 'Iced Lemon Tea (Teh O Limau)',
    price: 4.99,
    desc: 'Malaysian drink made from black tea and lime juice.',
    image: 'dish_teh_tarik.png',
    category: 'Drinks',
    spicy: false,
    popular: true
  },
  {
    id: 'peach-iced-tea',
    name: 'Peach Iced Tea',
    price: 4.99,
    desc: 'Black tea with freshly squeezed lime juice and peach flavor.',
    image: 'dish_teh_tarik.png',
    category: 'Drinks',
    spicy: false,
    popular: false
  },
  {
    id: 'white-coffee',
    name: 'White Coffee',
    price: 4.50,
    desc: 'Light and smooth Malaysian coffee made with milk.',
    image: 'dish_teh_tarik.png',
    category: 'Drinks',
    spicy: false,
    popular: false
  },
  {
    id: 'milo',
    name: 'Milo',
    price: 6.49,
    desc: 'Chocolate malt drink served hot or iced.',
    image: 'dish_milo_dino.png',
    category: 'Drinks',
    spicy: false,
    popular: true
  },
  {
    id: 'milo-snow',
    name: 'Milo Snow',
    price: 6.49,
    desc: 'Milo with milk and sugar, topped with whipped cream.',
    image: 'dish_milo_dino.png',
    category: 'Drinks',
    spicy: false,
    popular: true
  },
  {
    id: 'milo-dinosaur',
    name: 'Milo Dinosaur',
    price: 6.49,
    desc: 'Milo with milk, ice, and extra Milo powder on top.',
    image: 'dish_milo_dino.png',
    category: 'Drinks',
    spicy: false,
    popular: true
  },
  {
    id: 'kids-meal-combo',
    name: 'Kids Meal Combo',
    price: 8.95,
    desc: 'Chicken Nuggets + Chicken Rice + Chips - a complete meal for kids.',
    image: 'dish_chicken_rice.png',
    category: 'Kids Menu',
    spicy: false,
    popular: true
  },
  {
    id: 'prawn-crackers',
    name: 'Prawn Crackers',
    price: 2.99,
    desc: 'Light and crispy prawn crackers.',
    image: 'dish_spring_rolls.png',
    category: 'Street Food',
    spicy: false,
    popular: true
  },
  {
    id: 'crispy-wonton',
    name: 'Crispy Won Ton',
    price: 6.99,
    desc: 'Golden fried dumplings filled with prawns and chicken.',
    image: 'dish_wontons.png',
    category: 'Street Food',
    spicy: false,
    popular: true
  },
  {
    id: 'prawn-on-toast',
    name: 'Prawn on Toast',
    price: 6.99,
    desc: 'Crispy fried bread topped with prawn and chicken paste.',
    image: 'dish_spring_rolls.png',
    category: 'Street Food',
    spicy: false,
    popular: true
  },
  {
    id: 'crab-claws',
    name: 'Crab Claws',
    price: 8.99,
    desc: 'Breaded crab claws made from surimi meat.',
    image: 'dish_spring_rolls.png',
    category: 'Street Food',
    spicy: false,
    popular: true
  },
  {
    id: 'curry-fish-balls',
    name: 'Curry Fish Balls',
    price: 6.99,
    desc: 'Fish balls simmered in curry sauce with coconut milk.',
    image: 'dish_curry_laksa.png',
    category: 'Street Food',
    spicy: true,
    popular: true
  },
  {
    id: 'octopus-balls',
    name: 'Octopus Balls',
    price: 8.99,
    desc: 'Served with teriyaki sauce, mayonnaise, and dried tuna flakes.',
    image: 'dish_wontons.png',
    category: 'Street Food',
    spicy: false,
    popular: true
  },
  {
    id: 'satay-skewers',
    name: 'Satay Skewers (3)',
    price: 8.99,
    desc: 'Served with homemade peanut sauce. Options: Chicken / Fish Balls / Tofu',
    image: 'dish_satay.png',
    category: 'Street Food',
    spicy: true,
    popular: true
  },
  {
    id: 'prawn-rolls',
    name: 'Prawn Rolls',
    price: 8.99,
    desc: 'Delicious battered prawn rolls.',
    image: 'dish_spring_rolls.png',
    category: 'Street Food',
    spicy: false,
    popular: true
  },
  {
    id: 'chicken-balls',
    name: 'Chicken Balls',
    price: 8.99,
    desc: 'Cooked battered chicken breast pieces served with sweet and sour sauce.',
    image: 'dish_katsu.png',
    category: 'Street Food',
    spicy: false,
    popular: true
  },
  {
    id: 'plain-chips',
    name: 'Plain Chips',
    price: 4.99,
    desc: 'Classic crispy potato chips.',
    image: 'dish_salt_pepper.png',
    category: 'Street Food',
    spicy: false,
    popular: false
  },
  {
    id: 'salt-pepper-chips',
    name: 'Salt & Pepper Chips',
    price: 5.99,
    desc: 'Crispy chips seasoned with aromatic salt and pepper.',
    image: 'dish_salt_pepper.png',
    category: 'Street Food',
    spicy: true,
    popular: true
  },
  {
    id: 'hoi-nam-chicken-rice',
    name: 'Hoi Nam Chicken Rice',
    price: 12.99,
    desc: 'Poached chicken served with fragrant rice, chili and ginger sauce.',
    image: 'dish_chicken_rice.png',
    category: 'Traditional',
    spicy: false,
    popular: true
  },
  {
    id: 'traditional-nasi-lemak',
    name: 'Nasi Lemak',
    price: 13.95,
    desc: 'Coconut rice served with spicy sambal, crispy anchovies, peanuts, egg and chicken.',
    image: 'dish_nasi_lemak.png',
    category: 'Traditional',
    spicy: true,
    popular: true
  },
  {
    id: 'malaysian-curry',
    name: 'Malaysian Curry',
    price: 8.95,
    desc: 'Served with boiled rice or noodles. Options: Chicken / Beef / Tofu (+£1 for Prawn/Mixed).',
    image: 'dish_curry_laksa.png',
    category: 'Traditional',
    spicy: true,
    popular: true
  },
  {
    id: 'curry-laksa',
    name: 'Curry Laksa',
    price: 10.95,
    desc: 'Rich curry noodle soup served with rice options. Options: Chicken / Beef / Tofu (+£1 for Prawn/Mixed).',
    image: 'dish_curry_laksa.png',
    category: 'Traditional',
    spicy: true,
    popular: true
  },
  {
    id: 'melayuri-mee-goreng',
    name: 'Melayuri Mee Goreng',
    price: 8.95,
    desc: 'Spicy fried noodles with soy sauce and spices. Options: Chicken / Beef / Tofu (+£1 for Prawn/Mixed).',
    image: 'dish_ckw.png',
    category: 'Traditional',
    spicy: true,
    popular: false
  },
  {
    id: 'malaysian-fried-rice',
    name: 'Malaysian Fried Rice',
    price: 8.95,
    desc: 'Fried rice with egg and soy sauce and vegetables. Options: Chicken / Beef / Tofu (+£1 for Prawn/Mixed).',
    image: 'dish_nasi_lemak.png',
    category: 'Traditional',
    spicy: false,
    popular: false
  },
  {
    id: 'penang-char-kuay-teow',
    name: 'Penang Char Kuay Teow',
    price: 10.99,
    desc: 'Stir-fried flat rice noodles with dark sauce, egg, soy sauce and garlic chives.',
    image: 'dish_ckw.png',
    category: 'Traditional',
    spicy: false,
    popular: true
  },
  {
    id: 'malays-roti-canai-roll',
    name: 'Malays Roti Canai Roll',
    price: 7.95,
    desc: 'Crispy flaky flatbread roll served with curry sauce.',
    image: 'dish_roti_canai.png',
    category: 'Traditional',
    spicy: true,
    popular: false
  },
  {
    id: 'roti-canai-roll',
    name: 'Roti Canai Roll',
    price: 7.95,
    desc: 'Malaysian roti roll served with curry and peanut sauce.',
    image: 'dish_roti_canai.png',
    category: 'Traditional',
    spicy: false,
    popular: false
  },
  {
    id: 'boiled-rice',
    name: 'Boiled Rice',
    price: 8.00,
    desc: 'Plain steamed white rice.',
    image: 'dish_chicken_rice.png',
    category: 'Traditional',
    spicy: false,
    popular: false
  },
  {
    id: 'coconut-rice',
    name: 'Coconut Rice',
    price: 8.00,
    desc: 'Fragrant coconut-infused steamed rice.',
    image: 'dish_chicken_rice.png',
    category: 'Traditional',
    spicy: false,
    popular: false
  },
  {
    id: 'egg-fried-rice',
    name: 'Egg Fried Rice',
    price: 8.50,
    desc: 'Fluffy fried rice with scrambled eggs and vegetables.',
    image: 'dish_chicken_rice.png',
    category: 'Traditional',
    spicy: false,
    popular: true
  },
  {
    id: 'salt-pepper-veg-fritter',
    name: 'Salt & Pepper Veg Fritter',
    price: 14.99,
    desc: 'Crispy vegetable fritter cooked in black garlic, tofu, chicken, and thinly sliced vegetables, seasoned with salt and pepper.',
    image: 'dish_salt_pepper.png',
    category: 'Vegetarian',
    spicy: true,
    popular: true
  },
  {
    id: 'aromatic-crispy-veg-duck',
    name: 'Aromatic Crispy Veg Duck',
    price: 14.99,
    desc: 'Crispy vegetable duck with aromatic spices, green onions and Asian sauce.',
    image: 'dish_spring_rolls.png',
    category: 'Vegetarian',
    spicy: false,
    popular: true
  },
  {
    id: 'fried-veg-dumplings',
    name: 'Fried Veg Dumplings',
    price: 6.99,
    desc: 'Crispy fried dumplings filled with fresh vegetables.',
    image: 'dish_spring_rolls.png',
    category: 'Vegetarian',
    spicy: false,
    popular: false
  },
  {
    id: 'fried-veg-spring-rolls',
    name: 'Fried Veg Spring Rolls',
    price: 5.99,
    desc: 'Crispy golden spring rolls filled with fresh vegetables.',
    image: 'dish_spring_rolls.png',
    category: 'Vegetarian',
    spicy: false,
    popular: true
  },
  {
    id: 'fried-veg-curry-puff',
    name: 'Fried Veg Curry Puff',
    price: 6.99,
    desc: 'Flaked pastry filled with a savory mix of vegetables.',
    image: 'dish_spring_rolls.png',
    category: 'Vegetarian',
    spicy: true,
    popular: false
  }
];
