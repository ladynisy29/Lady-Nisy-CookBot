export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  ingredients: string[];
  prepTime: number;
  cookTime: number;
  difficulty: "Easy" | "Medium" | "Hard";
  servings: number;
  cuisine: string;
  mealType: string[];
  dietary: string[];
  instructions: string[];
}

export const recipes: Recipe[] = [
  {
    id: "1",
    title: "Classic Spaghetti Carbonara",
    description: "Creamy Italian pasta with crispy bacon, eggs, and parmesan cheese. A Roman classic that's ready in under 30 minutes.",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800&auto=format&fit=crop&q=60",
    ingredients: ["spaghetti", "bacon", "eggs", "parmesan", "garlic", "pepper", "olive oil"],
    prepTime: 10,
    cookTime: 20,
    difficulty: "Medium",
    servings: 4,
    cuisine: "Italian",
    mealType: ["dinner", "lunch"],
    dietary: [],
    instructions: [
      "Cook spaghetti according to package directions",
      "Fry bacon until crispy",
      "Mix eggs with parmesan",
      "Combine pasta with bacon and egg mixture",
      "Season with pepper and serve"
    ]
  },
  {
    id: "2",
    title: "Honey Garlic Chicken",
    description: "Sweet and savory chicken thighs glazed with honey and garlic. Perfect for a quick weeknight dinner.",
    image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800&auto=format&fit=crop&q=60",
    ingredients: ["chicken thighs", "honey", "garlic", "soy sauce", "olive oil", "butter"],
    prepTime: 10,
    cookTime: 25,
    difficulty: "Easy",
    servings: 4,
    cuisine: "Asian Fusion",
    mealType: ["dinner"],
    dietary: ["gluten-free"],
    instructions: [
      "Season chicken with salt and pepper",
      "Sear chicken in a hot pan",
      "Make honey garlic sauce",
      "Glaze chicken and finish cooking",
      "Serve with rice or vegetables"
    ]
  },
  {
    id: "3",
    title: "Fresh Caprese Salad",
    description: "Simple Italian salad with ripe tomatoes, fresh mozzarella, and fragrant basil drizzled with olive oil.",
    image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=800&auto=format&fit=crop&q=60",
    ingredients: ["tomatoes", "mozzarella", "basil", "olive oil", "salt", "pepper"],
    prepTime: 10,
    cookTime: 0,
    difficulty: "Easy",
    servings: 2,
    cuisine: "Italian",
    mealType: ["lunch", "appetizer"],
    dietary: ["vegetarian", "gluten-free"],
    instructions: [
      "Slice tomatoes and mozzarella",
      "Arrange alternating slices on a plate",
      "Add fresh basil leaves",
      "Drizzle with olive oil",
      "Season with salt and pepper"
    ]
  },
  {
    id: "4",
    title: "Garlic Butter Shrimp Pasta",
    description: "Succulent shrimp tossed with pasta in a rich garlic butter sauce. Restaurant quality at home!",
    image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800&auto=format&fit=crop&q=60",
    ingredients: ["shrimp", "pasta", "garlic", "butter", "lemon", "parsley", "olive oil", "parmesan"],
    prepTime: 15,
    cookTime: 15,
    difficulty: "Easy",
    servings: 4,
    cuisine: "Italian",
    mealType: ["dinner"],
    dietary: [],
    instructions: [
      "Cook pasta al dente",
      "Sauté garlic in butter and olive oil",
      "Add shrimp and cook until pink",
      "Toss with pasta and lemon juice",
      "Garnish with parsley and parmesan"
    ]
  },
  {
    id: "5",
    title: "Vegetable Stir Fry",
    description: "Colorful mixed vegetables stir-fried with a savory sauce. Healthy, quick, and customizable.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&auto=format&fit=crop&q=60",
    ingredients: ["broccoli", "bell peppers", "carrots", "mushrooms", "garlic", "soy sauce", "ginger", "vegetable oil"],
    prepTime: 15,
    cookTime: 10,
    difficulty: "Easy",
    servings: 4,
    cuisine: "Asian",
    mealType: ["dinner", "lunch"],
    dietary: ["vegetarian", "vegan"],
    instructions: [
      "Prep all vegetables into bite-sized pieces",
      "Heat oil in a wok or large pan",
      "Stir-fry vegetables starting with the firmest",
      "Add garlic and ginger",
      "Finish with soy sauce and serve over rice"
    ]
  },
  {
    id: "6",
    title: "Classic Beef Tacos",
    description: "Seasoned ground beef in warm tortillas with your favorite toppings. A family favorite!",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&auto=format&fit=crop&q=60",
    ingredients: ["ground beef", "tortillas", "lettuce", "tomatoes", "cheese", "onions", "sour cream", "cumin", "chili powder"],
    prepTime: 15,
    cookTime: 15,
    difficulty: "Easy",
    servings: 4,
    cuisine: "Mexican",
    mealType: ["dinner", "lunch"],
    dietary: [],
    instructions: [
      "Brown ground beef with spices",
      "Warm tortillas",
      "Prep toppings",
      "Assemble tacos",
      "Serve with lime wedges"
    ]
  },
  {
    id: "7",
    title: "Creamy Tomato Soup",
    description: "Velvety smooth tomato soup with a hint of basil. Comfort food at its finest.",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&auto=format&fit=crop&q=60",
    ingredients: ["tomatoes", "onions", "garlic", "cream", "basil", "butter", "chicken broth"],
    prepTime: 10,
    cookTime: 30,
    difficulty: "Easy",
    servings: 6,
    cuisine: "American",
    mealType: ["lunch", "dinner"],
    dietary: ["vegetarian"],
    instructions: [
      "Sauté onions and garlic",
      "Add tomatoes and broth",
      "Simmer until tomatoes break down",
      "Blend until smooth",
      "Stir in cream and basil"
    ]
  },
  {
    id: "8",
    title: "Lemon Herb Salmon",
    description: "Oven-baked salmon with fresh herbs and bright lemon. Healthy and delicious.",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&auto=format&fit=crop&q=60",
    ingredients: ["salmon", "lemon", "garlic", "dill", "olive oil", "butter"],
    prepTime: 10,
    cookTime: 15,
    difficulty: "Easy",
    servings: 4,
    cuisine: "Mediterranean",
    mealType: ["dinner"],
    dietary: ["gluten-free"],
    instructions: [
      "Preheat oven to 400°F",
      "Season salmon with herbs and lemon",
      "Top with butter",
      "Bake for 12-15 minutes",
      "Serve with vegetables"
    ]
  },
  {
    id: "9",
    title: "Mushroom Risotto",
    description: "Creamy Italian rice dish with earthy mushrooms and parmesan. Worth every stir!",
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&auto=format&fit=crop&q=60",
    ingredients: ["rice", "mushrooms", "onions", "garlic", "parmesan", "butter", "chicken broth", "thyme"],
    prepTime: 10,
    cookTime: 35,
    difficulty: "Medium",
    servings: 4,
    cuisine: "Italian",
    mealType: ["dinner"],
    dietary: ["vegetarian", "gluten-free"],
    instructions: [
      "Sauté mushrooms until golden",
      "Toast rice with onions",
      "Add broth gradually, stirring often",
      "Continue until rice is creamy",
      "Finish with parmesan and butter"
    ]
  },
  {
    id: "10",
    title: "Greek Salad",
    description: "Fresh Mediterranean salad with cucumber, tomatoes, olives, and feta cheese.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&auto=format&fit=crop&q=60",
    ingredients: ["cucumber", "tomatoes", "onions", "olives", "feta", "olive oil", "oregano"],
    prepTime: 15,
    cookTime: 0,
    difficulty: "Easy",
    servings: 4,
    cuisine: "Greek",
    mealType: ["lunch", "dinner"],
    dietary: ["vegetarian", "gluten-free"],
    instructions: [
      "Chop vegetables into chunks",
      "Add olives and feta",
      "Drizzle with olive oil",
      "Sprinkle with oregano",
      "Toss gently and serve"
    ]
  },
  {
    id: "11",
    title: "Chicken Fried Rice",
    description: "Quick and flavorful fried rice with tender chicken and vegetables. Better than takeout!",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&auto=format&fit=crop&q=60",
    ingredients: ["rice", "chicken", "eggs", "peas", "carrots", "soy sauce", "garlic", "scallions", "vegetable oil"],
    prepTime: 15,
    cookTime: 15,
    difficulty: "Easy",
    servings: 4,
    cuisine: "Asian",
    mealType: ["dinner", "lunch"],
    dietary: [],
    instructions: [
      "Cook rice and let it cool",
      "Stir-fry chicken until cooked",
      "Scramble eggs and set aside",
      "Fry rice with vegetables",
      "Combine all and season with soy sauce"
    ]
  },
  {
    id: "12",
    title: "Avocado Toast",
    description: "Trendy breakfast with creamy avocado on crispy toast. Customize with your favorite toppings!",
    image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=800&auto=format&fit=crop&q=60",
    ingredients: ["bread", "avocado", "eggs", "lemon", "salt", "pepper", "olive oil"],
    prepTime: 10,
    cookTime: 5,
    difficulty: "Easy",
    servings: 2,
    cuisine: "American",
    mealType: ["breakfast", "brunch"],
    dietary: ["vegetarian"],
    instructions: [
      "Toast bread until golden",
      "Mash avocado with lemon and salt",
      "Spread on toast",
      "Top with poached or fried egg",
      "Season and serve"
    ]
  }
];

export const cuisineTypes = ["All", "Italian", "Asian", "Mexican", "American", "Mediterranean", "Greek", "Asian Fusion"];
export const mealTypes = ["All", "breakfast", "brunch", "lunch", "dinner", "appetizer", "snack"];
export const dietaryOptions = ["vegetarian", "vegan", "gluten-free"];
export const difficultyLevels = ["Easy", "Medium", "Hard"];
