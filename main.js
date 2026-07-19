const recipes = [
  {
    name: "Grilled Lemon Herb Chicken",
    description:
      "Juicy grilled chicken breast marinated with fresh herbs and lemon",
    image:
      "grilled lemon herb chicken with vegetables, professional food photography",
    imgCover:
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=800&auto=format&fit=crop",
    prepTime: "20 min",
    cookTime: "25 min",
    totalTime: 45,
    servings: "4 people",
    difficulty: "Easy",
    category: "American",
    ratingsAverage: 4.7,
    ratingsQuantity: 186,
    ingredients: [
      "4 chicken breasts",
      "2 tbsp olive oil",
      "2 lemons, juiced",
      "3 garlic cloves, minced",
      "1 tsp rosemary",
      "1 tsp thyme",
      "Salt and black pepper",
    ],
    instructions: [
      "Mix olive oil, lemon juice, garlic, and herbs.",
      "Marinate chicken for at least 20 minutes.",
      "Preheat grill to medium-high heat.",
      "Grill chicken for 6-7 minutes per side.",
      "Check that chicken reaches 75°C (165°F).",
      "Serve with roasted vegetables or salad.",
    ],
    nutrition: {
      calories: "410 kcal",
      protein: "38g",
      carbs: "5g",
      fat: "24g",
      fiber: "1g",
      sodium: "520mg",
    },
    tips: [
      "Marinate longer for extra flavor.",
      "Let chicken rest before slicing.",
      "Use fresh herbs when possible.",
      "Don't overcook the chicken.",
      "Serve with grilled vegetables.",
    ],
  },

  {
    name: "Beef Tacos",
    description:
      "Crispy taco shells filled with seasoned ground beef and fresh toppings",
    image:
      "beef tacos with lettuce tomato cheese, professional food photography",
    imgCover:
      "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?q=80&w=800&auto=format&fit=crop",
    prepTime: "15 min",
    cookTime: "20 min",
    totalTime: 35,
    servings: "4 people",
    difficulty: "Easy",
    category: "Mexican",
    ratingsAverage: 4.9,
    ratingsQuantity: 315,
    ingredients: [
      "8 taco shells",
      "500g ground beef",
      "1 onion, diced",
      "2 tbsp taco seasoning",
      "Lettuce, shredded",
      "Cheddar cheese, grated",
      "Diced tomatoes",
    ],
    instructions: [
      "Cook onion until soft.",
      "Add ground beef and brown completely.",
      "Mix in taco seasoning and a little water.",
      "Warm taco shells in the oven.",
      "Fill shells with beef mixture.",
      "Top with lettuce, cheese, and tomatoes.",
    ],
    nutrition: {
      calories: "560 kcal",
      protein: "30g",
      carbs: "40g",
      fat: "29g",
      fiber: "5g",
      sodium: "720mg",
    },
    tips: [
      "Add sour cream for extra richness.",
      "Use fresh salsa.",
      "Warm tortillas before serving.",
      "Don't overfill tacos.",
      "Serve with guacamole.",
    ],
  },

  {
    name: "Vegetable Fried Rice",
    description:
      "Quick and flavorful fried rice loaded with colorful vegetables",
    image: "vegetable fried rice in bowl, professional food photography",
    imgCover:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=800&auto=format&fit=crop",
    prepTime: "10 min",
    cookTime: "15 min",
    totalTime: 25,
    servings: "4 people",
    difficulty: "Easy",
    category: "Asian",
    ratingsAverage: 4.6,
    ratingsQuantity: 205,
    ingredients: [
      "3 cups cooked rice",
      "2 eggs",
      "1 cup mixed vegetables",
      "2 tbsp soy sauce",
      "2 garlic cloves",
      "2 tbsp sesame oil",
      "2 green onions",
    ],
    instructions: [
      "Heat sesame oil in a large pan.",
      "Scramble eggs and set aside.",
      "Cook garlic and vegetables for 4 minutes.",
      "Add cooked rice and stir well.",
      "Mix in soy sauce and eggs.",
      "Garnish with green onions before serving.",
    ],
    nutrition: {
      calories: "430 kcal",
      protein: "14g",
      carbs: "58g",
      fat: "14g",
      fiber: "4g",
      sodium: "640mg",
    },
    tips: [
      "Use day-old rice.",
      "Cook over high heat.",
      "Don't overcrowd the pan.",
      "Add chili flakes for spice.",
      "Finish with sesame seeds.",
    ],
  },

  {
    name: "Classic Margherita Pizza",
    description:
      "Traditional Italian pizza with mozzarella, basil, and tomato sauce",
    image:
      "margherita pizza fresh basil mozzarella, professional food photography",
    imgCover:
      "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?q=80&w=800&auto=format&fit=crop",
    prepTime: "30 min",
    cookTime: "15 min",
    totalTime: 45,
    servings: "4 people",
    difficulty: "Medium",
    category: "Italian",
    ratingsAverage: 4.9,
    ratingsQuantity: 402,
    ingredients: [
      "1 pizza dough",
      "150g mozzarella",
      "100ml tomato sauce",
      "Fresh basil leaves",
      "2 tbsp olive oil",
      "Salt",
      "Black pepper",
    ],
    instructions: [
      "Preheat oven to 250°C.",
      "Roll out the pizza dough.",
      "Spread tomato sauce evenly.",
      "Add mozzarella slices.",
      "Bake for 12-15 minutes.",
      "Top with basil and olive oil before serving.",
    ],
    nutrition: {
      calories: "610 kcal",
      protein: "24g",
      carbs: "68g",
      fat: "26g",
      fiber: "3g",
      sodium: "780mg",
    },
    tips: [
      "Use fresh mozzarella.",
      "Bake on a pizza stone if possible.",
      "Don't overload toppings.",
      "Use fresh basil after baking.",
      "Serve immediately.",
    ],
  },

  {
    name: "Chocolate Brownies",
    description: "Rich, fudgy chocolate brownies with a crispy top",
    image: "homemade chocolate brownies, professional food photography",
    imgCover:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=800&auto=format&fit=crop",
    prepTime: "15 min",
    cookTime: "30 min",
    totalTime: 45,
    servings: "9 pieces",
    difficulty: "Easy",
    category: "Dessert",
    ratingsAverage: 4.9,
    ratingsQuantity: 510,
    ingredients: [
      "200g dark chocolate",
      "150g butter",
      "200g sugar",
      "3 eggs",
      "120g flour",
      "30g cocoa powder",
      "1 tsp vanilla extract",
    ],
    instructions: [
      "Preheat oven to 180°C.",
      "Melt butter and chocolate together.",
      "Whisk eggs with sugar.",
      "Mix in chocolate mixture and vanilla.",
      "Fold in flour and cocoa powder.",
      "Bake for 30 minutes and let cool before cutting.",
    ],
    nutrition: {
      calories: "390 kcal",
      protein: "5g",
      carbs: "42g",
      fat: "22g",
      fiber: "3g",
      sodium: "180mg",
    },
    tips: [
      "Don't overbake for fudgy brownies.",
      "Use good-quality chocolate.",
      "Let brownies cool completely.",
      "Add walnuts if desired.",
      "Store in an airtight container.",
    ],
  },

  {
    name: "Slow Cooked Beef Stew",
    description:
      "Tender beef simmered with potatoes, carrots, and herbs in a rich savory gravy",
    image:
      "slow cooked beef stew in rustic bowl, professional food photography",
    imgCover:
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop",
    prepTime: "20 min",
    cookTime: "120 min",
    totalTime: 140,
    servings: "6 people",
    difficulty: "Medium",
    category: "Comfort Food",
    ratingsAverage: 4.9,
    ratingsQuantity: 428,
    ingredients: [
      "800g beef chuck, cubed",
      "3 potatoes, chopped",
      "3 carrots, sliced",
      "1 onion, diced",
      "3 garlic cloves, minced",
      "500ml beef broth",
      "2 tbsp tomato paste",
      "2 tbsp olive oil",
      "1 tsp thyme",
      "Salt and black pepper",
    ],
    instructions: [
      "Season and sear the beef until browned.",
      "Cook onions and garlic until softened.",
      "Add tomato paste and beef broth.",
      "Return beef to the pot with vegetables and herbs.",
      "Cover and simmer for about 2 hours until beef is tender.",
      "Serve hot with fresh bread.",
    ],
    nutrition: {
      calories: "620 kcal",
      protein: "42g",
      carbs: "35g",
      fat: "34g",
      fiber: "6g",
      sodium: "810mg",
    },
    tips: [
      "Brown the beef well for deeper flavor.",
      "Cook on low heat for the most tender meat.",
      "Taste and adjust seasoning before serving.",
      "Add peas during the last 10 minutes.",
      "Even better the next day.",
    ],
    extendedTime: true,
  },

  {
    name: "Baked Lasagna",
    description:
      "Layers of pasta, seasoned beef, creamy béchamel, and melted mozzarella cheese",
    image: "homemade baked lasagna with cheese, professional food photography",
    imgCover:
      "https://images.unsplash.com/photo-1619895092538-128341789043?q=80&w=800&auto=format&fit=crop",
    prepTime: "30 min",
    cookTime: "60 min",
    totalTime: 90,
    servings: "8 people",
    difficulty: "Medium",
    category: "Italian",
    ratingsAverage: 4.8,
    ratingsQuantity: 512,
    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "500ml tomato sauce",
      "400g mozzarella cheese",
      "300ml béchamel sauce",
      "100g Parmesan cheese",
      "1 onion, diced",
      "2 garlic cloves",
      "2 tbsp olive oil",
      "Italian seasoning",
    ],
    instructions: [
      "Cook the beef with onion, garlic, and seasoning.",
      "Spread a layer of sauce in a baking dish.",
      "Layer pasta, meat sauce, béchamel, and cheese.",
      "Repeat until all ingredients are used.",
      "Top with mozzarella and Parmesan.",
      "Bake at 180°C for about 1 hour, then let rest for 10 minutes before serving.",
    ],
    nutrition: {
      calories: "710 kcal",
      protein: "39g",
      carbs: "48g",
      fat: "40g",
      fiber: "4g",
      sodium: "980mg",
    },
    tips: [
      "Let the lasagna rest before slicing.",
      "Fresh mozzarella gives the best texture.",
      "Don't overcook the pasta sheets.",
      "Cover with foil for the first 40 minutes.",
      "Freeze leftovers for an easy meal later.",
    ],

    extendedTime: true,
  },
];

document.getElementById("try-another-btn").onclick = function () {
  var randomIndex = Math.floor(Math.random() * recipes.length);
  console.log(randomIndex);
  var randomRecipe = recipes[randomIndex];
  showRecipe(randomRecipe);
};
function showRecipe(recipe) {
  document.getElementById("recipe-image").src = recipe.imgCover;
  document.getElementById("recipe-image").alt = recipe.name;
  document.getElementById("recipeName").textContent = recipe.name;
  document.getElementById("description").textContent = recipe.description;

  document.getElementById("ratingsAverage").innerHTML = recipe.ratingsAverage;
  document.getElementById("ratingsQuantity").innerHTML =
    "(" + recipe.ratingsQuantity + " reviews)";

  document.getElementById("prepTime").textContent = recipe.prepTime;
  document.getElementById("cookTime").textContent = recipe.cookTime;
  document.getElementById("servings").textContent = recipe.servings;

  // Badges
  document.getElementById("difficulty").textContent = recipe.difficulty;
  document.getElementById("category").textContent = recipe.category;

  // Time Warning!!!! none or not
  document.getElementById("time-warning").style.display = recipe.extendedTime
    ? "block"
    : "none";

  // Ingredients??
  let ingredients = "";

  for (let i = 0; i < recipe.ingredients.length; i++) {
    ingredients +=
      '<li class="ingredient-item">' +
      '<div class="ingredient-number">' +
      (i + 1) +
      "</div>" +
      "<span>" +
      recipe.ingredients[i] +
      "</span>" +
      "</li>";
  }

  document.getElementById("ingredients-list").innerHTML = ingredients;

  /* Instructions secction*/
  let instructions = "";

  for (let i = 0; i < recipe.instructions.length; i++) {
    instructions +=
      '<div class="instruction-step">' +
      '<div class="step-number">' +
      (i + 1) +
      "</div>" +
      "<div>" +
      '<p class="mb-0">' +
      recipe.instructions[i] +
      "</p>" +
      "</div>" +
      "</div>";
  }

  document.getElementById("instructions-list").innerHTML = instructions;
  document.getElementById("instructions-list").innerHTML = instructions;
  // Nutrition sec
  document.getElementById("calories").textContent = recipe.nutrition.calories;
  document.getElementById("protein").textContent = recipe.nutrition.protein;
  document.getElementById("carbs").textContent = recipe.nutrition.carbs;
  document.getElementById("fat").textContent = recipe.nutrition.fat;
  document.getElementById("fiber").textContent = recipe.nutrition.fiber;
  document.getElementById("sodium").textContent = recipe.nutrition.sodium;

  // Tips section
  let tips = "";

  for (let i = 0; i < recipe.tips.length; i++) {
    tips +=
      '<div class="tip-item d-flex align-items-start">' +
      '<i class="fas fa-circle-check tip-icon"></i>' +
      '<p class="mb-0">' +
      recipe.tips[i] +
      "</p>" +
      "</div>";
  }

  document.getElementById("tips-list").innerHTML = tips;
}
