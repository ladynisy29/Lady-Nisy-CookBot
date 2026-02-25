import { Filter, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cuisineTypes, mealTypes, dietaryOptions } from "@/data/recipes";
import { cn } from "@/lib/utils";

interface FilterBarProps {
  cuisine: string;
  mealType: string;
  dietary: string[];
  matchMode: "strict" | "flexible";
  onCuisineChange: (cuisine: string) => void;
  onMealTypeChange: (mealType: string) => void;
  onDietaryChange: (dietary: string[]) => void;
  onMatchModeChange: (mode: "strict" | "flexible") => void;
}

export function FilterBar({
  cuisine,
  mealType,
  dietary,
  matchMode,
  onCuisineChange,
  onMealTypeChange,
  onDietaryChange,
  onMatchModeChange,
}: FilterBarProps) {
  const toggleDietary = (option: string) => {
    if (dietary.includes(option)) {
      onDietaryChange(dietary.filter((d) => d !== option));
    } else {
      onDietaryChange([...dietary, option]);
    }
  };

  return (
    <div className="space-y-4">
      {/* Match mode toggle */}
      <div className="flex items-center justify-between p-4 bg-card rounded-2xl shadow-soft">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-primary" />
          <span className="font-medium">Matching mode</span>
        </div>
        <div className="flex bg-secondary rounded-xl p-1">
          <button
            onClick={() => onMatchModeChange("strict")}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-all",
              matchMode === "strict"
                ? "bg-card shadow-soft text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Use all ingredients
          </button>
          <button
            onClick={() => onMatchModeChange("flexible")}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-all",
              matchMode === "flexible"
                ? "bg-card shadow-soft text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Flexible matches
          </button>
        </div>
      </div>

      {/* Filter options */}
      <div className="flex flex-wrap gap-3">
        {/* Cuisine filter */}
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-muted-foreground mb-2">
            Cuisine
          </label>
          <div className="flex flex-wrap gap-2">
            {cuisineTypes.map((c) => (
              <Button
                key={c}
                variant={cuisine === c ? "tagActive" : "tag"}
                size="tag"
                onClick={() => onCuisineChange(c)}
              >
                {c}
              </Button>
            ))}
          </div>
        </div>

        {/* Meal type filter */}
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-muted-foreground mb-2">
            Meal Type
          </label>
          <div className="flex flex-wrap gap-2">
            {mealTypes.map((m) => (
              <Button
                key={m}
                variant={mealType === m ? "tagActive" : "tag"}
                size="tag"
                onClick={() => onMealTypeChange(m)}
                className="capitalize"
              >
                {m}
              </Button>
            ))}
          </div>
        </div>

        {/* Dietary filter */}
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-muted-foreground mb-2">
            Dietary
          </label>
          <div className="flex flex-wrap gap-2">
            {dietaryOptions.map((d) => (
              <Button
                key={d}
                variant={dietary.includes(d) ? "tagActive" : "tag"}
                size="tag"
                onClick={() => toggleDietary(d)}
                className="capitalize"
              >
                {d}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
