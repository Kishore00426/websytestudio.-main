import { Developer } from "../models/Developer.js";

export async function seedDeveloper(): Promise<void> {
  const existing = await Developer.findOne({ username: "developer" });
  if (existing) return;

  const password = process.env["DEVELOPER_PASSWORD"];
  if (!password) {
    console.warn("DEVELOPER_PASSWORD not set — skipping developer seed");
    return;
  }

  await Developer.create({ username: "developer", password });
  console.log("Developer account created");
}
