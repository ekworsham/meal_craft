// lib/users-db.ts
import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL!);

export type User = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  passwordHash: string;
};

export async function getUserByEmail(
  email: string
): Promise<User | null> {
  try {
    const rows = await sql`
      SELECT
        id,
        COALESCE (first_name, '') AS "firstName",
        COALESCE (last_name, '') AS "lastName",
        email,
        password_hash AS "passwordHash"
      FROM users
      WHERE LOWER(email) = LOWER(${email})
      LIMIT 1
    `;

    return (rows[0] as User | undefined) ?? null;
  } catch (error) {
    console.error("Failed to fetch user:", error);
    throw new Error("Failed to fetch user.");
  }
}

export async function updateUserProfile(
  userId: number,
  data: {
    firstName: string;
    lastName: string;
    email: string;
    password?: string;
  }
): Promise<User | null> {
  try {
    let rows;

    if (data.password) {
      rows = await sql`
        UPDATE users
        SET
          first_name = ${data.firstName},
          last_name = ${data.lastName},
          email = ${data.email},
          password_hash = ${data.password}
        WHERE id = ${userId}
        RETURNING
          id,
          first_name AS "firstName",
          last_name AS "lastName",
          email,
          password_hash AS "passwordHash"
      `;
    } else {
      rows = await sql`
        UPDATE users
        SET
          first_name = ${data.firstName},
          last_name = ${data.lastName},
          email = ${data.email}
        WHERE id = ${userId}
        RETURNING
          id,
          first_name AS "firstName",
          last_name AS "lastName",
          email,
          password_hash AS "passwordHash"
      `;
    }

    return (rows[0] as User | undefined) ?? null;
  } catch (error) {
    console.error("Failed to update user profile:", error);
    throw new Error("Failed to update user profile.");
  }
}

export async function deleteUser(id: number): Promise<void> {
  await sql`
    DELETE FROM users
    WHERE id = ${id};
  `;
}

export async function getUserById(
  id: number
): Promise<User | null> {
  try {
    const rows = await sql`
      SELECT
        id,
        COALESCE(first_name, '') AS "firstName",
        COALESCE(last_name, '') AS "lastName",
        email,
        password_hash AS "passwordHash"
      FROM users
      WHERE id = ${id}
      LIMIT 1
    `;

    return (rows[0] as User | undefined) ?? null;
  } catch (error) {
    console.error("Failed to fetch user:", error);
    throw new Error("Failed to fetch user.");
  }
}