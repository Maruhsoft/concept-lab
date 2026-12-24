/**
 * TypeScript Utility Types — end-to-end demonstration
 *
 * Run with: npx tsx examples.ts   (or paste into the TypeScript playground)
 *
 * British English comments and messages throughout.
 */

// ---------- Core object utilities ----------

interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "member";
  settings: {
    theme: "light" | "dark";
    notifications: boolean;
  };
}

// Partial — every property becomes optional (shallow)
type PartialUser = Partial<User>;

function updateUser(id: number, changes: PartialUser): void {
  console.log(`Updating user ${id} with`, changes);
}

updateUser(42, { name: "Ada" }); // valid
// updateUser(42, { settings: { theme: "dark" } }); // settings is still the full type if provided

// Required — the opposite of Partial
type RequiredUser = Required<PartialUser>;

// Readonly — properties cannot be reassigned
type ReadonlyUser = Readonly<User>;

// Pick — keep only the listed keys
type UserIdentity = Pick<User, "id" | "name" | "email">;

// Omit — remove the listed keys
type UserWithoutSettings = Omit<User, "settings">;

// ---------- Record ----------

type RolePermissions = Record<User["role"], string[]>;

const permissions: RolePermissions = {
  admin: ["read", "write", "delete"],
  member: ["read"],
};

console.log("Admin permissions:", permissions.admin);

// ---------- Union utilities ----------

type Status = "pending" | "active" | "archived" | null | undefined;

type NonNullStatus = NonNullable<Status>; // "pending" | "active" | "archived"

type ActiveOnly = Extract<Status, "active" | "pending">;
type NotArchived = Exclude<Status, "archived">;

// ---------- Function utilities ----------

function createUser(name: string, email: string, role: User["role"] = "member"): User {
  return {
    id: Math.floor(Math.random() * 1000),
    name,
    email,
    role,
    settings: { theme: "light", notifications: true },
  };
}

type CreateUserParams = Parameters<typeof createUser>; // [string, string, "admin" | "member"]
type CreateUserReturn = ReturnType<typeof createUser>; // User

function logCreation(...args: CreateUserParams): void {
  console.log("Creating with", args);
}

logCreation("Grace", "grace@example.com", "admin");

// ---------- Class utility ----------

class Session {
  constructor(public userId: number, public startedAt: Date = new Date()) {}
}

type SessionInstance = InstanceType<typeof Session>;

const session: SessionInstance = new Session(42);
console.log("Session started at", session.startedAt.toISOString());

// ---------- Combining utilities ----------

// A form that starts empty and is gradually filled
type UserForm = Partial<Pick<User, "name" | "email" | "role">>;

function submitForm(form: Required<UserForm>): void {
  console.log("Submitting complete form for", form.name);
}

const draft: UserForm = { name: "Alan" };
// submitForm(draft); // error — not all fields present
submitForm({ name: "Alan", email: "alan@example.com", role: "member" });

console.log("\nUtility type demonstration complete.");
