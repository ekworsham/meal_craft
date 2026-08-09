import Link from "next/link";
import { getRecipeById } from "@/lib/recipe-db";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function RecipePage({ params }: PageProps) {
  const { id } = await params;

  console.log("RECIPE ID FROM URL:", id);
  console.log("RECIPE ID AS NUMBER:", Number(id));

  const recipeId = Number(id);

  if (!Number.isInteger(recipeId)) {
    return <p>Invalid recipe ID.</p>;
  }

  const recipe = await getRecipeById(recipeId);

  if (!recipe) {
    return <p>Recipe not found.</p>;
  }

  return (
    <main className="max-w-3xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6">
        {recipe.title}
      </h1>

      <div className="border rounded-lg shadow p-6 bg-white">
        <h2 className="text-xl font-semibold mb-4">
          Instructions
        </h2>

        <p>{recipe.instructions}</p>
      </div>

      <div className="mt-8">
        <Link
          href="/recipes"
          className="bg-blue-300 !text-black font-bold px-4 py-2 rounded hover:bg-blue-700 hover:!text-white"
        >
          ← Back to Recipes
        </Link>
      </div>
    </main>
);
}