/**
 * Recipe registry. Registration is manual: create the file, then add it
 * here. `npm run audit:workflows` fails on an unregistered recipe file.
 * Order is editorial: within a goal group, recipes appear in this order.
 */
import type { WorkflowRecipe } from "../recipe-types";
import { blogPostRecipe } from "./blog-post-generator";
import { meetingFollowUpRecipe } from "./meeting-intelligence";
import { shortVideoRecipe } from "./video-editing";

export const RECIPES: WorkflowRecipe[] = [blogPostRecipe, meetingFollowUpRecipe, shortVideoRecipe];

export function getRecipeBySlug(slug: string): WorkflowRecipe | undefined {
  return RECIPES.find((r) => r.slug === slug);
}

export function getAllRecipes(): WorkflowRecipe[] {
  return RECIPES;
}
