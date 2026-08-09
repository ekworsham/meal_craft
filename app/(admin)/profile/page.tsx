import { auth } from "@/auth";
import { getUserByEmail } from "@/lib/users-db";
import ProfileCard from "@/components/ProfileCard";
import ProfileForm from "@/components/ProfileForm";


export default async function MyProfilePage() {
  const session = await auth();

  if (!session?.user?.email) {
    return <p>You must be signed in to view your profile.</p>;
  }

  const user = await getUserByEmail(session.user.email);

  if (!user) {
    return <p>User profile not found.</p>;
  }

  const firstName = user.firstName;
  const lastName = user.lastName;

  return (
    <main className="mx-auto max-w-6xl px-6 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-[#003566]">
          My Profile
        </h1>

        <p className="mt-2 text-gray-600">
          View and manage your MealCraft account information.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <ProfileCard
          firstName={firstName}
          lastName={lastName}
          email={user.email}
        />

        <ProfileForm
          initialFirstName={firstName}
          initialLastName={lastName}
          initialEmail={user.email}
        />
      </div>
    </main>
  );
}