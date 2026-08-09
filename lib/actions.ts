'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { auth, signIn, signOut } from '@/auth';
import { AuthError } from 'next-auth';
import bcrypt from 'bcryptjs';
import { neon } from '@neondatabase/serverless';
import { getUserByEmail, getUserById, updateUserProfile, deleteUser } from '@/lib/users-db';

import {
  updateRecipe,
  deleteRecipe,
  addRecipes,
} from '@/lib/recipe-db';

const sql = neon(process.env.DATABASE_URL!);

async function requireAuthenticatedUser() {
  const session = await auth();

  if (!session?.user?.email) {
    return null;
  }

  return await getUserByEmail(session.user.email);
}

export async function authenticate(
  prevState: string | undefined,
  formData: FormData
) {
  try {
    await signIn('credentials', {
      email: formData.get('email'),
      password: formData.get('password'),
      redirectTo: '/recipes',
    });
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid email or password.';
        default:
          return 'Something went wrong.';
      }
    }

    throw error;
  }
}

export async function logout() {
  await signOut({
    redirectTo: "/",
  });
}

const CreateUserSchema = z.object({
  firstName: z.string().trim().min(1, 'First name is required.'),
  lastName: z.string().trim().min(1, 'Last name is required.'),
  email: z.string().trim().email('Enter a valid email address.'),
  password: z
    .string()
    .min(6, 'Password must contain at least 6 characters.'),
});

export async function createUser(
  prevState: string | undefined,
  formData: FormData
): Promise<string> {
  const validatedFields = CreateUserSchema.safeParse({
    firstName: formData.get('firstName'),
    lastName: formData.get('lastName'),
    email: formData.get('email'),
    password: formData.get('password'),
  });

  if (!validatedFields.success) {
    return (
      validatedFields.error.issues[0]?.message ??
      'Invalid account information.'
    );
  }

const { firstName, lastName, email, password } =
  validatedFields.data;

  try {
    const existingUsers = await sql`
      SELECT id
      FROM users
      WHERE LOWER(email) = LOWER(${email})
      LIMIT 1
    `;

    if (existingUsers.length > 0) {
      return 'An account with this email already exists.';
    }

    const passwordHash = await bcrypt.hash(password, 10);

    await sql`
      INSERT INTO users (
        first_name,
        last_name,
        email,
        password_hash
      )
      VALUES (
        ${firstName},
        ${lastName},
        ${email.toLowerCase()},
        ${passwordHash}
      )
    `;

    return 'Account created successfully. You can now sign in.';
  } catch (error) {
    console.error('Failed to create account:', error);
    return 'Unable to create your account. Please try again.';
  }
}

const ProfileSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, 'First name is required.'),

  lastName: z
    .string()
    .trim()
    .min(1, 'Last name is required.'),

  email: z
    .string()
    .trim()
    .email('Enter a valid email address.'),

  password: z
    .string()
    .optional(),
});

export async function updateProfile(
  prevState: string | undefined,
  formData: FormData
): Promise<string | undefined> {
  void prevState;

  const user = await requireAuthenticatedUser();

  if (!user) {
    return 'You must be signed in to update your profile.';
  }

  const validatedFields = ProfileSchema.safeParse({
    firstName: formData.get('firstName'),
    lastName: formData.get('lastName'),
    email: formData.get('email'),
    password: formData.get('password') || undefined,
  });

  if (!validatedFields.success) {
    return (
      validatedFields.error.issues[0]?.message ??
      'Invalid profile information.'
    );
  }

  const {
    firstName,
    lastName,
    email,
    password,
  } = validatedFields.data;

  try {
    const existingUser = await getUserByEmail(email);

    if (existingUser && existingUser.id !== user.id) {
      return 'An account with this email already exists.';
    }

    let passwordHash: string | undefined;

    if (password) {
      if (password.length < 6) {
        return 'Password must contain at least 6 characters.';
      }

      passwordHash = await bcrypt.hash(password, 10);
    }

    await updateUserProfile(user.id, {
      firstName,
      lastName,
      email,
      password: passwordHash,
    });

    return 'Profile updated successfully.';
  } catch (error) {
    console.error('Failed to update profile:', error);
    return 'Unable to update your profile. Please try again.';
  }
}

const RecipeSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Title is required')
    .max(255, 'Title must be 255 characters or less'),

  instructions: z
    .string()
    .trim()
    .min(1, 'Instructions are required'),
});

export async function createRecipe(formData: FormData) {
  const user = await requireAuthenticatedUser();

  if (!user) {
    throw new Error('You must be signed in to add a recipe.');
  }

  const validatedFields = RecipeSchema.safeParse({
    title: formData.get('title'),
    instructions: formData.get('instructions'),
  });

  if (!validatedFields.success) {
    throw new Error('Invalid recipe data.');
  }

  await addRecipes(validatedFields.data, user.id);

  revalidatePath('/recipes');
  redirect('/recipes');
}

export async function editRecipe(id: number, formData: FormData) {
  const user = await requireAuthenticatedUser();

  if (!user) {
    throw new Error('You must be signed in to edit a recipe.');
  }

  const validatedFields = RecipeSchema.safeParse({
    title: formData.get('title'),
    instructions: formData.get('instructions'),
  });

  if (!validatedFields.success) {
    throw new Error('Invalid recipe data.');
  }

  await updateRecipe(id, validatedFields.data);

  revalidatePath('/recipes');
  redirect('/recipes');
}

export async function removeRecipe(
  id: number,
  prevState: string | undefined
): Promise<string | undefined> {
  void prevState;

  const user = await requireAuthenticatedUser();

  if (!user) {
    return "You must be signed in to delete a recipe.";
  }

  await deleteRecipe(id);

  revalidatePath("/recipes");

  return "Recipe deleted successfully.";
}

export async function removeUser(
  prevState: string | undefined
): Promise<string | undefined> {
  void prevState;

  const user = await requireAuthenticatedUser();

  if (!user) {
    return "You must be signed in to delete a user.";
  }

  await deleteUser(user.id);

  await signOut({
    redirectTo: "/",
  });
}