import { useState, useRef, useEffect } from "react";
import { X, Plus, Search } from "lucide-react";
import { ingredientsList } from "@/data/ingredients";
import { cn } from "@/lib/utils";

interface IngredientInputProps {
  selectedIngredients: string[];
  onIngredientsChange: (ingredients: string[]) => void;
}

export function IngredientInput({ selectedIngredients, onIngredientsChange }: IngredientInputProps) {
  const [inputValue, setInputValue] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (inputValue.trim().length > 0) {
      const filtered = ingredientsList
        .filter(
          (ing) =>
            ing.toLowerCase().includes(inputValue.toLowerCase()) &&
            !selectedIngredients.includes(ing)
        )
        .slice(0, 8);
      setSuggestions(filtered);
      setShowSuggestions(true);
      setHighlightedIndex(-1);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [inputValue, selectedIngredients]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(e.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const addIngredient = (ingredient: string) => {
    if (!selectedIngredients.includes(ingredient)) {
      onIngredientsChange([...selectedIngredients, ingredient]);
    }
    setInputValue("");
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  const removeIngredient = (ingredient: string) => {
    onIngredientsChange(selectedIngredients.filter((i) => i !== ingredient));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (highlightedIndex >= 0 && suggestions[highlightedIndex]) {
        addIngredient(suggestions[highlightedIndex]);
      } else if (inputValue.trim() && suggestions.length > 0) {
        addIngredient(suggestions[0]);
      }
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
    } else if (e.key === "Backspace" && inputValue === "" && selectedIngredients.length > 0) {
      removeIngredient(selectedIngredients[selectedIngredients.length - 1]);
    }
  };

  return (
    <div className="w-full">
      {/* Selected ingredients tags */}
      {selectedIngredients.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {selectedIngredients.map((ingredient, index) => (
            <span
              key={ingredient}
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium",
                "bg-tag text-tag-foreground animate-scale-in",
                index % 3 === 0 && "stagger-1",
                index % 3 === 1 && "stagger-2",
                index % 3 === 2 && "stagger-3"
              )}
            >
              {ingredient}
              <button
                onClick={() => removeIngredient(ingredient)}
                className="ml-0.5 hover:bg-accent/20 rounded-full p-0.5 transition-colors"
                aria-label={`Remove ${ingredient}`}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Input field */}
      <div className="relative">
        <div className="relative flex items-center">
          <Search className="absolute left-4 w-5 h-5 text-muted-foreground" />
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => inputValue.trim() && setShowSuggestions(true)}
            placeholder="Type an ingredient (e.g., chicken, tomatoes, pasta...)"
            className={cn(
              "w-full h-14 pl-12 pr-4 rounded-2xl",
              "bg-card border-2 border-border",
              "text-foreground placeholder:text-muted-foreground",
              "focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10",
              "transition-all duration-200 shadow-soft"
            )}
          />
        </div>

        {/* Suggestions dropdown */}
        {showSuggestions && suggestions.length > 0 && (
          <div
            ref={suggestionsRef}
            className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-xl shadow-elevated z-50 overflow-hidden animate-fade-in"
          >
            {suggestions.map((suggestion, index) => (
              <button
                key={suggestion}
                onClick={() => addIngredient(suggestion)}
                className={cn(
                  "w-full px-4 py-3 text-left flex items-center gap-3 transition-colors",
                  highlightedIndex === index
                    ? "bg-secondary"
                    : "hover:bg-secondary/50"
                )}
              >
                <Plus className="w-4 h-4 text-accent" />
                <span className="font-medium">{suggestion}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Quick add suggestions */}
      {selectedIngredients.length === 0 && (
        <div className="mt-4">
          <p className="text-sm text-muted-foreground mb-2">Popular ingredients:</p>
          <div className="flex flex-wrap gap-2">
            {["chicken", "pasta", "tomatoes", "eggs", "cheese", "garlic"].map((ing) => (
              <button
                key={ing}
                onClick={() => addIngredient(ing)}
                className="px-3 py-1.5 rounded-full text-sm bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
              >
                + {ing}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
