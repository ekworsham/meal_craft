*************PROJECT DESCRIPTION*************
MealCraft is a simple meal‑planning web app that lets users create weekly meal plans and store basic recipes. It helps people quickly organize what they’ll eat and generate a simple grocery list. The app is designed for anyone who wants an easy way to plan meals.

************TEAM MEMBERS*************
Michael Bowman
Keith Worsham
Pam Worsham
Benedicta Etim

**************SETUP INSTRUCTIONS*****************
## Getting Started
-Clone the meal_craft repository
-Install dependencies
npm install
-create .env.local file
-Add the required environmental variables
DATABASE_URL:
AUTH_SECRET=
-Start the development server
npm run dev
-Open http://localhost:3000 with your browser to see the result.
- When logged out, users can view recipes and select **Sign in to Add Recipe**.
- New users can select **Create an Account** and provide their full name, email, and password.
- Existing users can select **Sign In** using their email and password.
- After signing in, users can add, view, edit, and delete recipes.

******************DEPLOYMENT INSTRUCTIONS****************
MealCraft is deployed using Vercel.
GitHub repository is automatically importing into Vercel.
The production application is available at VERCEL URL, [MealCraft Live Site](https://meal-craft-sandy.vercel.app/)
- When logged out, users can view recipes and select **Sign in to Add Recipe**.
- New users can select **Create an Account** and provide their full name, email, and password.
- Existing users can select **Sign In** using their email and password.
- After signing in, users can add, view, edit, and delete recipes.

MealCraft uses Next.js App Router API routes for authentication and recipe management.

*************API ROUTE DOCUMENTATION**********************
## API Routes
MealCraft uses Next.js App Router API routes for authentication and recipe-related requests.

### Authentication
| Route | Purpose |
|---|---|
| `/api/auth/[...nextauth]` | Handles Auth.js authentication and session-related requests. |

### Recipes
| Method | Route | Purpose |
|---|---|---|
| `GET` | `/api/recipes` | Tests the recipes API route and returns a confirmation message. |
| `GET` | `/api/recipes/[id]` | Tests the individual recipe API route and returns a confirmation message. |

*******************KNOWN ISSUES OR OPPORTUNITIES****************
- The recipe API routes currently use placeholder GET responses.
- Additional recipe API functionality, including creating, updating, and deleting recipes through API routes, could be added in future development.
- Profile editing could be expanded to persist profile changes directly to the database.

*******************TEAM WORKFLOW (Recurring)*****************
These are recurring responsibilities rather than one-time issues.
******Weekly Sprint Planning*****
*Rotate meeting facilitator each week
*Review backlog and assign issues
*Set sprint goals
*Update GitHub Project Board
*****Code Reviews*****
*Every Pull Request reviewed by at least one teammate
*Target 24-hour review turnaround
*Verify code style, functionality, and documentation
*****Daily/Asynchronous Communication*****
*Post progress updates in team chat
*Raise blockers early
*Keep issue status current (Not Started → In Progress → Review → Done)

