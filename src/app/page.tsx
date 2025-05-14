"use client";

import { useState, useEffect, useMemo } from "react";
import type { Recipe } from "@/types";
import { suggestRecipes } from "@/ai/flows/suggest-recipes";
import { IngredientForm } from "@/components/fridge-chef/ingredient-form";
import { RecipeList } from "@/components/fridge-chef/recipe-list";
import { useToast } from "@/hooks/use-toast";
import useLocalStorage from "@/hooks/use-local-storage";
import { Separator } from "@/components/ui/separator";

const FAVORITES_STORAGE_KEY = "fridgechef-favorites";

export default function HomePage() {
  const [suggestedRecipes, setSuggestedRecipes] = useState<Recipe[]>([]);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);
  const [favoriteRecipes, setFavoriteRecipes] = useLocalStorage<Recipe[]>(FAVORITES_STORAGE_KEY, []);
  const { toast } = useToast();

  const favoriteRecipeIds = useMemo(() => {
    return new Set(favoriteRecipes.map(r => r.id));
  }, [favoriteRecipes]);

  const handleSuggestRecipes = async (ingredients: string) => {
    setIsLoadingSuggestions(true);
    setSuggestedRecipes([]); // Clear previous suggestions
    try {
      const result = await suggestRecipes({ ingredients });
      if (result.recipes && result.recipes.length > 0) {
        const newRecipes = result.recipes.map((name, index) => ({
          // Using name as ID for simplicity, ensure it's somewhat unique for the session
          id: `${name.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}-${index}`, 
          name,
        }));
        setSuggestedRecipes(newRecipes);
      } else {
        setSuggestedRecipes([]);
        toast({
          title: "No Recipes Found",
          description: "We couldn't find any recipes with those ingredients. Try adding more!",
          variant: "default",
        });
      }
    } catch (error) {
      console.error("Error suggesting recipes:", error);
      toast({
        title: "Error",
        description: "Failed to get recipe suggestions. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoadingSuggestions(false);
    }
  };

  const handleToggleFavorite = (recipe: Recipe) => {
    setFavoriteRecipes(prevFavorites => {
      const isAlreadyFavorite = prevFavorites.some(fav => fav.id === recipe.id);
      if (isAlreadyFavorite) {
        toast({ title: "Recipe Removed", description: `"${recipe.name}" removed from favorites.` });
        return prevFavorites.filter(fav => fav.id !== recipe.id);
      } else {
        toast({ title: "Recipe Saved!", description: `"${recipe.name}" added to favorites.` });
        return [...prevFavorites, recipe];
      }
    });
  };

  return (
    <div className="space-y-8">
      <IngredientForm onSubmit={handleSuggestRecipes} isLoading={isLoadingSuggestions} />

      {(suggestedRecipes.length > 0 || isLoadingSuggestions) && (
         <RecipeList
          title="Recipe Suggestions"
          recipes={suggestedRecipes}
          favoriteRecipeIds={favoriteRecipeIds}
          onToggleFavorite={handleToggleFavorite}
          isLoading={isLoadingSuggestions}
          emptyStateMessage="No suggestions found for these ingredients."
        />
      )}
      
      { (suggestedRecipes.length > 0 || isLoadingSuggestions) && favoriteRecipes.length > 0 && <Separator className="my-8" />}

      <RecipeList
        title="My Favorite Recipes"
        recipes={favoriteRecipes}
        favoriteRecipeIds={favoriteRecipeIds}
        onToggleFavorite={handleToggleFavorite}
        emptyStateMessage="You haven't saved any favorite recipes yet. Find some suggestions above!"
      />
    </div>
  );
}
