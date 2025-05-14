"use client";

import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const ingredientFormSchema = z.object({
  ingredients: z.string().min(3, { message: "Please list at least one ingredient." }),
});

type IngredientFormValues = z.infer<typeof ingredientFormSchema>;

interface IngredientFormProps {
  onSubmit: (ingredients: string) => void;
  isLoading: boolean;
}

export function IngredientForm({ onSubmit, isLoading }: IngredientFormProps) {
  const form = useForm<IngredientFormValues>({
    resolver: zodResolver(ingredientFormSchema),
    defaultValues: {
      ingredients: "",
    },
  });

  const handleSubmit: SubmitHandler<IngredientFormValues> = (data) => {
    onSubmit(data.ingredients);
  };

  return (
    <Card className="mb-8 shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl">What's in your fridge?</CardTitle>
        <CardDescription>List your ingredients, separated by commas, and we'll suggest some recipes!</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <CardContent>
            <FormField
              control={form.control}
              name="ingredients"
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor="ingredients-input">Ingredients</FormLabel>
                  <FormControl>
                    <Textarea
                      id="ingredients-input"
                      placeholder="e.g., chicken breast, broccoli, soy sauce, garlic"
                      className="resize-none"
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
              {isLoading ? (
                "Finding Recipes..."
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" /> Suggest Recipes
                </>
              )}
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
