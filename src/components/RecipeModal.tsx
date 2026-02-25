import { X, Clock, ChefHat, Users, Check, ShoppingCart } from "lucide-react";
import { Recipe } from "@/data/recipes";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface RecipeModalProps {
  recipe: Recipe;
  userIngredients: string[];
  onClose: () => void;
}

export function RecipeModal({ recipe, userIngredients, onClose }: RecipeModalProps) {
  const matchedIngredients = recipe.ingredients.filter((ing) =>
    userIngredients.some((userIng) => ing.toLowerCase().includes(userIng.toLowerCase()) || userIng.toLowerCase().includes(ing.toLowerCase()))
  );
  const missingIngredients = recipe.ingredients.filter(
    (ing) => !userIngredients.some((userIng) => ing.toLowerCase().includes(userIng.toLowerCase()) || userIng.toLowerCase().includes(ing.toLowerCase()))
  );

  const difficultyColor = {
    Easy: "text-accent",
    Medium: "text-warning",
    Hard: "text-destructive",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-card rounded-2xl shadow-elevated overflow-hidden animate-scale-in">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-card/90 backdrop-blur-sm hover:bg-secondary transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable content */}
        <div className="overflow-y-auto max-h-[90vh]">
          {/* Hero image */}
          <div className="relative aspect-video">
            <img
              src={recipe.image}
              alt={recipe.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="flex gap-2 mb-2">
                {recipe.dietary.map((diet) => (
                  <span
                    key={diet}
                    className="px-2 py-1 rounded-full text-xs font-medium bg-card/90 text-foreground"
                  >
                    {diet}
                  </span>
                ))}
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground">
                {recipe.title}
              </h2>
              <p className="text-primary-foreground/80 mt-1">{recipe.cuisine}</p>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Description */}
            <p className="text-muted-foreground mb-6">{recipe.description}</p>

            {/* Stats */}
            <div className="flex flex-wrap gap-4 mb-6 pb-6 border-b border-border">
              <div className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-xl">
                <Clock className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Total Time</p>
                  <p className="font-semibold">{recipe.prepTime + recipe.cookTime} min</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-xl">
                <ChefHat className={cn("w-5 h-5", difficultyColor[recipe.difficulty])} />
                <div>
                  <p className="text-xs text-muted-foreground">Difficulty</p>
                  <p className={cn("font-semibold", difficultyColor[recipe.difficulty])}>
                    {recipe.difficulty}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-xl">
                <Users className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Servings</p>
                  <p className="font-semibold">{recipe.servings}</p>
                </div>
              </div>
            </div>

            {/* Ingredients */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4">Ingredients</h3>
              <div className="grid gap-2">
                {matchedIngredients.map((ing) => (
                  <div
                    key={ing}
                    className="flex items-center gap-3 px-4 py-3 bg-tag rounded-xl"
                  >
                    <Check className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="font-medium capitalize">{ing}</span>
                    <span className="ml-auto text-xs text-accent font-medium">You have this!</span>
                  </div>
                ))}
                {missingIngredients.map((ing) => (
                  <div
                    key={ing}
                    className="flex items-center gap-3 px-4 py-3 bg-missing rounded-xl"
                  >
                    <ShoppingCart className="w-5 h-5 text-missing-foreground flex-shrink-0" />
                    <span className="font-medium capitalize text-missing-foreground">{ing}</span>
                    <span className="ml-auto text-xs text-missing-foreground">Need to buy</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Instructions */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4">Instructions</h3>
              <ol className="space-y-4">
                {recipe.instructions.map((step, index) => (
                  <li key={index} className="flex gap-4">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold text-sm">
                      {index + 1}
                    </span>
                    <p className="pt-1 text-foreground">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button onClick={onClose} variant="secondary" className="flex-1">
                Back to Recipes
              </Button>
              <Button variant="accent" className="flex-1">
                Save Recipe
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
