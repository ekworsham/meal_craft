"use client";

import { removeUser } from "@/lib/actions";
import { useActionState } from "react";

export default function DeleteUserButton() {
  const [message, formAction, isPending] = useActionState(
    removeUser,
    undefined
  );

  return (
    <div>
      <form action={formAction}>
        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded bg-red-800 px-4 py-2 text-white hover:bg-red-700 disabled:opacity-50"
        >
          {isPending ? "Deleting..." : "Delete Account"}
        </button>
      </form>

      {message && (
        <p
          className={
            message.includes("successfully")
              ? "mt-2 text-green-700"
              : "mt-2 text-red-600"
          }
          role="alert"
        >
          {message}
        </p>
      )}
    </div>
  );
}