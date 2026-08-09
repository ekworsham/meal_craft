"use client";

import { updateProfile } from "@/lib/actions";
import { useActionState, useState } from "react";

type ProfileFormProps = {
  initialFirstName?: string;
  initialLastName?: string;
  initialEmail?: string;
};

export default function ProfileForm({
  initialFirstName = "",
  initialLastName = "",
  initialEmail = "",
}: ProfileFormProps) {
  const [firstName, setFirstName] = useState(initialFirstName ?? "");
  const [lastName, setLastName] = useState(initialLastName ?? "");
  const [email, setEmail] = useState(initialEmail ?? "");
  const [password, setPassword] = useState("");

  const [message, formAction, isPending] = useActionState(
    updateProfile,
    undefined
  );

  return (
    <div className="rounded-lg border bg-white p-6 shadow">
      <h2 className="mb-6 text-2xl font-bold">Edit Profile</h2>

      <form action={formAction} className="space-y-5">
        <div>
          <label
            htmlFor="firstName"
            className="mb-2 block font-semibold"
          >
            First Name
          </label>

          <input
            id="firstName"
            name="firstName"
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
            className="w-full rounded-lg border border-gray-300 p-3 focus:border-[#0077B6] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="lastName"
            className="mb-2 block font-semibold"
          >
            Last Name
          </label>

          <input
            id="lastName"
            name="lastName"
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
            className="w-full rounded-lg border border-gray-300 p-3 focus:border-[#0077B6] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block font-semibold"
          >
            Email Address
          </label>

          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-lg border border-gray-300 p-3 focus:border-[#0077B6] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-2 block font-semibold"
          >
            New Password
          </label>

          <input
            id="password"
            name="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Leave blank to keep current password"
            className="w-full rounded-lg border border-gray-300 p-3 focus:border-[#0077B6] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-[#F77F00] px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
        >
          {isPending ? "Saving..." : "Save Profile"}
        </button>

        {message && (
          <p
            className={
              message.includes("successfully")
                ? "text-green-700"
                : "text-red-600"
            }
            role="status"
          >
            {message}
          </p>
        )}
      </form>
    </div>
  );
}