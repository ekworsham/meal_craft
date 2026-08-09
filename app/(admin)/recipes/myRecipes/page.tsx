import { auth } from "@/auth";
import { getUserByEmail } from "@/lib/users-db";
import { getRecipesByUserId } from "@/lib/recipe-db";

export default async function MyRecipesPage() {
  const session = await auth();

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
            </div>
          ))}
        </div>
      )}
    </main>
  );
}