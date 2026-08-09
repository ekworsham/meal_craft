import { auth } from "@/auth";
import { getUserByEmail } from "@/lib/users-db";
import { getRecipesByUserId } from "@/lib/recipe-db";
import Link from "next/link";
import DeleteRecipeButton from "@/components/DeleteRecipeButton";


export default async function MyRecipesPage() {
  const session = await auth();
  const isLoggedIn = !!session?.user;

  if (!session?.user?.email) {
    return <p>You must be signed in to view your recipes.</p>;
  }

  const user = await getUserByEmail(session.user.email);

  if (!user) {
    return <p>User not found.</p>;
  }

  const recipes = await getRecipesByUserId(user.id);

  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="mb-6 text-3xl font-bold">My Recipes</h1>

      {recipes.length === 0 ? (
        <p>You have not created any recipes yet.</p>
      ) : (
        <div className="space-y-6">
          {recipes.map((recipe) => (
            <div
              key={recipe.id}
              className="rounded-lg border bg-white p-6 shadow"
            >
              <h2 className="mb-2 text-2xl font-semibold">
                {recipe.title}
              </h2>

              <p className="text-gray-700">
                {recipe.instructions}
              </p>
              <div className="flex flex-col gap-2 md:flex-row">
              {/* View */}
              <Link
                href={`/recipes/${recipe.id}`}
                className="w-full rounded bg-gray-600 px-4 py-2 text-center text-white md:w-24"
              >
                View
              </Link>

              {/* Edit */}
              {isLoggedIn ? (
                <Link
                  href={`/recipes/${recipe.id}/edit`}
                  className="w-full rounded bg-slate-600 px-4 py-2 text-center text-white md:w-24"
                >
                  Edit
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="w-full rounded bg-slate-500 px-4 py-2 text-center text-white md:w-24"
                >
                  Edit
                </Link>
              )}

              {/* Delete */}
              <DeleteRecipeButton id={recipe.id} />
            </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}