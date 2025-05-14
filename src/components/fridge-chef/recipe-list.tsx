"use client";

import type { Recipe } from "@/types";
import { RecipeCard } from "./recipe-card";
import { Skeleton } from "@/components/ui/skeleton";

interface RecipeListProps {
  title: string;
  recipes: Recipe[];
  favoriteRecipeIds: Set<string>;
  onToggleFavorite: (recipe: Recipe) => void;
  isLoading?: boolean;
  emptyStateMessage?: string;
}

export function RecipeList({
  title,
  recipes,
  favoriteRecipeIds,
  onToggleFavorite,
  isLoading = false,
  emptyStateMessage = "No recipes to show.",
}: RecipeListProps) {
  return (
    <section className="mb-8">
      <h2 className="text-2xl font-semibold mb-4 text-secondary-foreground">{title}</h2>
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : recipes.length === 0 ? (
        <p className="text-muted-foreground">{emptyStateMessage}</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              isFavorite={favoriteRecipeIds.has(recipe.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function CardSkeleton() {
  return (
    <div className="p-4 border rounded-lg shadow-sm bg-card">
      <Skeleton className="h-6 w-3/4 mb-2" />
      <Skeleton className="h-4 w-1/2 mb-4" />
      <div className="flex justify-end">
        <Skeleton className="h-8 w-8 rounded-full" />
      </div>
    </div>
  );
}
