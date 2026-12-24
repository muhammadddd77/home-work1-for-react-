"use server";

import { readFile, writeFile } from "node:fs/promises";

export const saveMessage = async (data: FormData) => {
  const db = JSON.parse(await readFile("db.json", "utf8"));

  db.messages.push({
    name: data.get("name"),
    email: data.get("email"),
    message: data.get("message"),
  });

  await writeFile("db.json", JSON.stringify(db, null, 2));
};
