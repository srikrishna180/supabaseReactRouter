// Authentication handlers
// These will be used with React Router loaders/actions for now
// Can be easily adapted for Fastify later

import { createUser, getUserByEmail } from "./db";

export async function registerUser(email: string, name?: string) {
  const existingUser = await getUserByEmail(email);
  if (existingUser) {
    throw new Error("User already exists");
  }
  
  const user = await createUser(email, name);
  return user;
}

export async function loginUser(email: string) {
  const user = await getUserByEmail(email);
  if (!user) {
    throw new Error("User not found");
  }
  
  return user;
}
