"use client";

import type { Recipe } from "@/types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface RecipeCardProps {
  recipe: Recipe;
  isFavorite: boolean;
  onToggleFavorite: (recipe: Recipe) => void;
}

export function RecipeCard({ recipe, isFavorite, onToggleFavorite }: RecipeCardProps) {
  return (
    <Card className="flex flex-col justify-between shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="text-lg">{recipe.name}</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Placeholder for potential future details like short description or image */}
        {/* For now, instructions are not provided by the AI */}
      </CardContent>
      <CardFooter>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onToggleFavorite(recipe)}
          aria-label={isFavorite ? "Remove from favorites" : "Save to favorites"}
          className="text-destructive hover:text-destructive"
        >
          <Heart className={cn("h-5 w-5", isFavorite ? "fill-destructive" : "fill-none")} />
        </Button>
      </CardFooter>
    </Card>
  );
}
