import { useState, useMemo } from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { IngredientInput } from "@/components/IngredientInput";
import { RecipeCard } from "@/components/RecipeCard";
import { RecipeModal } from "@/components/RecipeModal";
import { FilterBar } from "@/components/FilterBar";
import { recipes, Recipe } from "@/data/recipes";
import { UtensilsCrossed, ChefHat } from "lucide-react";

const Index = () => {
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [cuisine, setCuisine] = useState("All");
  const [mealType, setMealType] = useState("All");
  const [dietary, setDietary] = useState<string[]>([]);
  const [matchMode, setMatchMode] = useState<"strict" | "flexible">("flexible");

  const filteredRecipes = useMemo(() => {
    let filtered = [...recipes];

    // Filter by cuisine
    if (cuisine !== "All") {
      filtered = filtered.filter((r) => r.cuisine === cuisine);
    }

    // Filter by meal type
    if (mealType !== "All") {
      filtered = filtered.filter((r) => r.mealType.includes(mealType));
    }

    // Filter by dietary restrictions
    if (dietary.length > 0) {
      filtered = filtered.filter((r) =>
        dietary.every((d) => r.dietary.includes(d))
      );
    }

    // If no ingredients selected, return filtered recipes
    if (selectedIngredients.length === 0) {
      return filtered;
    }

    // Calculate match scores
    const withScores = filtered.map((recipe) => {
      const matchedCount = recipe.ingredients.filter((ing) =>
        selectedIngredients.some(
          (userIng) =>
            ing.toLowerCase().includes(userIng.toLowerCase()) ||
            userIng.toLowerCase().includes(ing.toLowerCase())
        )
      ).length;
      const matchPercentage = (matchedCount / recipe.ingredients.length) * 100;
      return { recipe, matchedCount, matchPercentage };
    });

    // Filter based on match mode
    let matches = withScores;
    if (matchMode === "strict") {
      // Only show recipes where user has at least 70% of ingredients
      matches = withScores.filter((m) => m.matchPercentage >= 70);
    } else {
      // Flexible: show recipes with at least one matching ingredient
      matches = withScores.filter((m) => m.matchedCount > 0);
    }

    // Sort by match percentage (highest first)
    matches.sort((a, b) => b.matchPercentage - a.matchPercentage);

    return matches.map((m) => m.recipe);
  }, [selectedIngredients, cuisine, mealType, dietary, matchMode]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />

      {/* Main content */}
      <main id="search-section" className="container mx-auto px-4 pb-20">
        {/* Ingredient input section */}
        <section className="max-w-3xl mx-auto mb-12">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-foreground mb-2">
              What's in your kitchen?
            </h2>
            <p className="text-muted-foreground">
              Add the ingredients you have, and we'll find matching recipes
            </p>
          </div>
          <IngredientInput
            selectedIngredients={selectedIngredients}
            onIngredientsChange={setSelectedIngredients}
          />
        </section>

        {/* Filters */}
        {selectedIngredients.length > 0 && (
          <section className="mb-8 animate-fade-in">
            <FilterBar
              cuisine={cuisine}
              mealType={mealType}
              dietary={dietary}
              matchMode={matchMode}
              onCuisineChange={setCuisine}
              onMealTypeChange={setMealType}
              onDietaryChange={setDietary}
              onMatchModeChange={setMatchMode}
            />
          </section>
        )}

        {/* Results */}
        <section>
          {selectedIngredients.length > 0 && (
            <div className="flex items-center gap-2 mb-6">
              <UtensilsCrossed className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold">
                {filteredRecipes.length} recipe{filteredRecipes.length !== 1 ? "s" : ""} found
              </h3>
            </div>
          )}

          {filteredRecipes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRecipes.map((recipe, index) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  userIngredients={selectedIngredients}
                  onViewRecipe={setSelectedRecipe}
                  index={index}
                />
              ))}
            </div>
          ) : selectedIngredients.length > 0 ? (
            <div className="text-center py-16">
              <ChefHat className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                No recipes found
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Try adding more ingredients, removing some filters, or switching to flexible matching mode.
              </p>
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-secondary mb-4">
                <ChefHat className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Add ingredients to get started
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Type in the ingredients you have available, and we'll show you all the delicious recipes you can make.
              </p>
            </div>
          )}
        </section>
      </main>

      {/* Recipe Modal */}
      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          userIngredients={selectedIngredients}
          onClose={() => setSelectedRecipe(null)}
        />
      )}

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Made with ❤️ to reduce food waste and inspire home cooking</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
