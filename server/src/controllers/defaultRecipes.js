//!! William McLaughlin - 348949
const defaultRecipes = [
  {
    title: 'tomato soup',
    instructions: 'Max HP +5',
    ingredients: ['8 tomatoes'],
  },
  {
    title: 'carrot cake',
    instructions: 'Dodge Roll +5%',
    ingredients: ['8 carrots', '5 eggs', '6 wheat'],
  },
  {
    title: 'corncob',
    instructions: 'Max HP +5',
    ingredients: ['9 corn'],
  },
  {
    title: 'fish soup',
    instructions: 'Crit dmg +12.5%',
    ingredients: ['4 carrot', '6 common roach', '7 potatoes'],
  },
  {
    title: 'oven salmon',
    instructions: 'Fishing speed +50%',
    ingredients: ['7 superior salmon', '6 potatoes', '5 spice'],
  },
  {
    title: 'green salad',
    instructions: 'HP +5',
    ingredients: ['8 lettuce', '6 tomatoes'],
  },
  {
    title: 'fish salad',
    instructions: 'Power Attack dmg +50%',
    ingredients: ['6 red herring', '9 lettuce', '5 potatoes'],
  },
  {
    title: 'mushroom skewer',
    instructions: 'HP +5',
    ingredients: ['7 brown mushroom', '2 onion', '5 tomatoes'],
  },
  {
    title: 'garlic mushrooms',
    instructions: '+5 max HP',
    ingredients: ['6 red mushroom', '5 onion', '4 spices'],
  },
  {
    title: 'mushroom omelette',
    instructions: 'strafing speed +5%',
    ingredients: ['6 egg', '7 white mushroom'],
  },
  {
    title: 'baked potatoes',
    instructions: '+5 max HP',
    ingredients: ['3 eggs', '5 common roach', '7 potatoes'],
  },
  {
    title: 'potato salad',
    instructions: 'Dmg block +5%',
    ingredients: ['4 eggs', '7 potatoes', '4 onions'],
  },
  {
    title: 'catfish kabayaki',
    instructions: '+100% drops',
    ingredients: ['3 Namazu', '5 wheat', '6 onion', '4 rice'],
  },
  {
    title: 'steakhouse salad',
    instructions: '+9F heat prot.',
    ingredients: ['8 lettuce', '6 steak','6 tomatoes','2 spices'],
  },
  {
    title: 'flank steak',
    instructions: 'Backstab crit +5%',
    ingredients: ['8 steak','5 potatoes'],
  },
  {
    title: 'hamburger',
    instructions: '+5 max HP',
    ingredients: ['4 lettuce','5 steak','4 wheat'],
  },
  {
    title: 'burrito',
    instructions: '+10 dmg deflect',
    ingredients: ['4 lettuce','4 steak','3 spice','5 wheat'],
  },
  {
    title: 'tenderloin',
    instructions: 'Melee vs monsters +2.5%',
    ingredients: ['4 carrots','5 white mushrooms','8 steak', '4 potatoes'],
  },
  {
    title: 'mushroom salad',
    instructions: 'pwr attk +50%',
    ingredients: ['6 brown mushrooms','6 lettuce','4 onions'],
  },
  {
    title: 'mushroom risotto',
    instructions: 'Running speed +2.5%',
    ingredients: ['9 brown mushrooms','5 red mushrooms','6 rice','4 onion'],
  },
  {
    title: 'bacon mushrooms',
    instructions: 'Fishing speed +50%',
    ingredients: ['4 steak','7 red mushrooms'],
  },
  {
    title: 'mushroom broth',
    instructions: 'dmg block +5%',
    ingredients: ['4 bones','5 carrots','8 red mushrooms','6 potatoes'],
  },
  {
    title: 'mushroom pie',
    instructions: 'crit hit dmg +12.5%',
    ingredients: ['8 white mushrooms', '5 onions','4 spices','5 wheat'],
  },
  {
    title: 'onion rings',
    instructions: '+5 max HP',
    ingredients: ['7 onions','5 wheat'],
  },
  {
    title: 'peloponnesian vegetables',
    instructions: 'Crit hit chance +1.5%',
    ingredients: ['4 carrot','6 onion','5 spice'],
  },
  {
    title: 'fish balls',
    instructions: 'Strafing speed +5%',
    ingredients: ['5 egg','6 roach','4 spice'],
  },
  {
    title: 'fishsticks',
    instructions: 'Dodge roll speed +5%',
    ingredients: ['5 corn', '7 red herring'],
  },  {
    title: 'salmon burger',
    instructions: 'Critical hit chance +1.5%',
    ingredients: ['4 salmon','4 lettuce','5 onion','5 wheat'],
  },
  {
    title: 'fried vendacci',
    instructions: 'Strafing speed +5%',
    ingredients: ['5 corn', '9 red herring'],
  },
  {
    title: 'onion broth',
    instructions: 'Search efficiency +15',
    ingredients: ['4 egg','3 steak','6 onion','3 wheat'],
  },
  {
    title: 'french fries',
    instructions: 'dodge roll speed +5%',
    ingredients: ['8 potato','5 spice'],
  },
  {
    title: 'rice bowl',
    instructions: 'Max HP +5',
    ingredients: ['7 rice','5 onion'],
  },
  {
    title: 'grilled zander',
    instructions: 'Max HP +5',
    ingredients: ['4 zander','6 onion','5 spice'],
  },
  {
    title: 'fish pie',
    instructions: 'Enemy view range shrunk 4%',
    ingredients: ['8 zander','5 potatoes','4 wheat'],
  },
  {
    title: 'zander risotto',
    instructions: 'melee damage vs monsters +2.5%',
    ingredients: ['7 zander','6 red mushrooms','3 onion','8 rice'],
  },
  {
    title: 'smoothie',
    instructions: 'enemy view range shrunk 4%',
    ingredients: ['8 berries','6 eggs'],
  },
  {
    title: 'berry tart',
    instructions: 'Backstab damage +25%',
    ingredients: ['10 berries','5 egg','5 wheat'],
  },  {
    title: 'strawberry sponge cake',
    instructions: 'Evade chance +2.5%',
    ingredients: ['10 berries','4 eggs','6 wheat'],
  },
  {
    title: 'tomato bruschetta',
    instructions: 'Backstab critical hit chance +5%',
    ingredients: ['3 onion','4 tomatoes','5 wheat'],
  },
  {
    title: 'tomato gratin',
    instructions: 'Delay between melee attacks -5%',
    ingredients: ['3 carrots','4 onions','6 tomatoes','3 wheat'],
  },
  {
    title: 'bone marrow',
    instructions: 'Critical hit chance +1.5%',
    ingredients: ['5 berries','6 bone'],
  },
  {
    title: 'bone gulai',
    instructions: 'Max HP +5',
    ingredients: ['12 bone','7 berries','4 spice'],
  },
  {
    title: 'bone broth',
    instructions: 'Melee attack speed +5%',
    ingredients: ['6 potatoes','12 bones',' 8 carrots','4 brown mushrooms'],
  },
  {
    title: 'cactus salad',
    instructions: 'Evade chance +2.5%',
    ingredients: ['8 cactus','10 lettuce','6 tomatoes'],
  },
  {
    title: 'cactus juice',
    instructions: 'Backstab critical hit chance +5%',
    ingredients: ['12 cactus','5 tomatoes'],
  },
  {
    title: 'fried cactus',
    instructions: '?',
    ingredients: ['8 cactus','5 onions','5 spice','4 tomatoes'],
  },
  {
    title: 'carrot juice',
    instructions: 'Search efficiency +15',
    ingredients: ['12 carrots','6 tomatoes'],
  },
  {
    title: 'roasted carrots',
    instructions: 'Delay between melee attacks -5%',
    ingredients: ['7 carrots','4 corn','4 onion','5 wheat'],
  },
  {
    title: 'street corn',
    instructions: 'Build limit +15',
    ingredients: ['8 corn','6 onion','4 spices'],
  },
  {
    title: 'corned hash beef',
    instructions: 'Damage deflect +10%',
    ingredients: ['7 corn','6 steak','5 potatoes','3 spice'],
  },
  {
    title: 'pancake',
    instructions: 'Backstab damage +25%',
    ingredients: ['4 berries','7 eggs','4 wheat'],
  },
  {
    title: "eggs'n'bacon",
    instructions: 'Search efficiency +15',
    ingredients: ['6 eggs','4 steaks'],
  },  {
    title: 'full breakfast',
    instructions: 'Evade chance +2.5%',
    ingredients: ['8 eggs','6 steaks','6 white mushrooms','4 tomatoes'],
  },
  {
    title: "fish'n'chips",
    instructions: 'Fishing speed +50%',
    ingredients: ['7 common roach','5 potatoes'],
  },
  {
    title: 'sushi',
    instructions: 'Enemy view range shrunk 4%',
    ingredients: ['5 common roach','5 red herring','8 rice'],
  },
  {
    title: 'beef rice bowl',
    instructions: 'Melee Damage vs monsters +2.5%',
    ingredients: ['6 carrots','5 steaks','4 brown mushrooms','8 rice'],
  },
  {
    title: 'chili soup',
    instructions: 'Backstab damage +25%',
    ingredients: ['7 tomatoes','6 spice'],
  },
  {
    title: 'chili dogs',
    instructions: 'Max HP +5',
    ingredients: ['6 steaks','5 spices','5 wheat'],
  },
  {
    title: 'curry',
    instructions: 'Cold protection +9F',
    ingredients: ['5 onions','4 rice','8 spice','7 tomatoes'],
  },
  {
    title: 'bread',
    instructions: 'Max HP +5',
    ingredients: ['2 corn','7 wheat'],
  },
  {
    title: 'pasta bolognese',
    instructions: 'Max HP +5',
    ingredients: ['7 steaks','6 tomatoes','6 wheat'],
  },
  {
    title: 'kimchi',
    instructions: 'Build limit +15',
    ingredients: ['6 lettuce','4 onions','6 carrots','3 spice'],
  },
  {
    title: 'curry udon',
    instructions: 'Critical hit chance +1.5%',
    ingredients: ['4 wheat','2 meat','3 carrots','6 spice'],
  },
  {
    title: 'smoked fish pasta',
    instructions: 'Max HP +5',
    ingredients: ['6 salmon','3 red mushrooms','6 wheat'],
  },
  {
    title: 'mushroom skillet',
    instructions: 'Max HP +5',
    ingredients: ['5 steaks','6 white mushrooms','4 spice'],
  },
  {
    title: 'kalakkko',
    instructions: 'Running speed +2.5%',
    ingredients: ['6 Superior Salmon','6 steaks','3 spice', '6 wheat'],
  },
];

export default defaultRecipes;
