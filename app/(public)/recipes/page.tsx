// app/(pubic)/recipes/page.tsx
import Link from "next/link";
import { auth } from "@/auth";
import { getRecipes } from "@/lib/recipe-db";
import DeleteRecipeButton from "@/components/DeleteRecipeButton";

export default async function RecipesPage() {
  const session = await auth();
  const isLoggedIn = !!session?.user;
  const recipes = await getRecipes();

  return (
    <main className="max-w-4xl mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Recipes</h1>

        <div className="flex gap-3">
          <Link
            href="/recipes/myRecipes"
            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
          >
            My Recipes
          </Link>

          {isLoggedIn ? (
            <Link
              href="/recipes/new"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Add Recipe
            </Link>
          ) : (
            <Link
              href="/login"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Sign in to Add Recipe
            </Link>
          )}
        </div>
      </div>

      {!isLoggedIn ? (
        <p className="mb-6 rounded border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800">
          You must be signed in to edit a recipe.
        </p>
      ) : null}

      <div className="space-y-6">
        {recipes.map((recipe) => (
          <div
            key={recipe.id}
            className="border rounded-lg shadow p-6 bg-white"
          >
            <h2 className="text-2xl font-semibold mb-2">
              {recipe.title}
            </h2>

            <p className="text-gray-700 mb-6">
              {recipe.instructions}
            </p>

            <div className="flex gap-3">
              <Link
                href={`/recipes/${recipe.id}`}
                className="bg-gray-600 text-white px-4 py-2 rounded"
              >
                View
              </Link>

              {isLoggedIn ? (
                <Link
                  href={`/recipes/${recipe.id}/edit`}
                  className="bg-yellow-500 text-white px-4 py-2 rounded"
                >
                  Edit
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="bg-yellow-500 text-white px-4 py-2 rounded"
                >
                  Sign in to Edit
                </Link>
              )}

              <DeleteRecipeButton id={recipe.id} />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}