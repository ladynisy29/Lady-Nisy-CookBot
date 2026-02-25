import { Clock, ChefHat, Users, Check, ShoppingCart } from "lucide-react";
import { Recipe } from "@/data/recipes";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface RecipeCardProps {
  recipe: Recipe;
  userIngredients: string[];
  onViewRecipe: (recipe: Recipe) => void;
  index?: number;
}

export function RecipeCard({ recipe, userIngredients, onViewRecipe, index = 0 }: RecipeCardProps) {
  const matchedIngredients = recipe.ingredients.filter((ing) =>
    userIngredients.some((userIng) => ing.toLowerCase().includes(userIng.toLowerCase()) || userIng.toLowerCase().includes(ing.toLowerCase()))
  );
  const missingIngredients = recipe.ingredients.filter(
    (ing) => !userIngredients.some((userIng) => ing.toLowerCase().includes(userIng.toLowerCase()) || userIng.toLowerCase().includes(ing.toLowerCase()))
  );
  const matchPercentage = Math.round((matchedIngredients.length / recipe.ingredients.length) * 100);

  const difficultyColor = {
    Easy: "text-accent",
    Medium: "text-warning",
    Hard: "text-destructive",
  };

  return (
    <article
      className={cn(
        "group bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-card-hover",
        "transition-all duration-300 hover:-translate-y-1",
        "animate-slide-up opacity-0",
        index === 0 && "stagger-1",
        index === 1 && "stagger-2",
        index === 2 && "stagger-3",
        index === 3 && "stagger-4",
        index === 4 && "stagger-5"
      )}
      style={{ animationFillMode: "forwards" }}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Match badge */}
        <div className="absolute top-3 right-3">
          <span
            className={cn(
              "px-3 py-1.5 rounded-full text-sm font-semibold backdrop-blur-sm",
              matchPercentage === 100
                ? "bg-accent/90 text-accent-foreground"
                : matchPercentage >= 70
                ? "bg-tag/90 text-tag-foreground"
                : "bg-card/90 text-foreground"
            )}
          >
            {matchPercentage}% match
          </span>
        </div>
        {/* Dietary badges */}
        {recipe.dietary.length > 0 && (
          <div className="absolute top-3 left-3 flex gap-1.5">
            {recipe.dietary.slice(0, 2).map((diet) => (
              <span
                key={diet}
                className="px-2 py-1 rounded-full text-xs font-medium bg-card/90 text-foreground backdrop-blur-sm"
              >
                {diet}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Title and meta */}
        <div className="mb-3">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            {recipe.cuisine}
          </span>
          <h3 className="text-lg font-semibold text-foreground mt-1 line-clamp-1 group-hover:text-primary transition-colors">
            {recipe.title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {recipe.description}
        </p>

        {/* Stats */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            <span>{recipe.prepTime + recipe.cookTime} min</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ChefHat className={cn("w-4 h-4", difficultyColor[recipe.difficulty])} />
            <span className={difficultyColor[recipe.difficulty]}>{recipe.difficulty}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4" />
            <span>{recipe.servings}</span>
          </div>
        </div>

        {/* Ingredients preview */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-1.5">
            {matchedIngredients.slice(0, 3).map((ing) => (
              <span
                key={ing}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-tag text-tag-foreground"
              >
                <Check className="w-3 h-3" />
                {ing}
              </span>
            ))}
            {missingIngredients.slice(0, 2).map((ing) => (
              <span
                key={ing}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-missing text-missing-foreground"
              >
                <ShoppingCart className="w-3 h-3" />
                {ing}
              </span>
            ))}
            {recipe.ingredients.length > 5 && (
              <span className="px-2 py-1 rounded-full text-xs text-muted-foreground">
                +{recipe.ingredients.length - 5} more
              </span>
            )}
          </div>
        </div>

        {/* CTA */}
        <Button
          onClick={() => onViewRecipe(recipe)}
          className="w-full"
          variant="default"
        >
          View Recipe
        </Button>
      </div>
    </article>
  );
}
