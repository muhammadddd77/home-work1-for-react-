import axios from "axios";
import { revalidatePath } from "next/cache";

export type User = {
  id: number;
  name: string;
  age: number;
};

const api = "https://to-dos-api.softclub.tj/api/users"

export async function getData() {
  try {
    const { data } = await axios.get(api);
    return data;
  } catch (error) {
    console.error(error);
  }
}

export async function deleteData(id: number) {
  try {
    await axios.delete(api + "/" + id);
    revalidatePath("/");
  } catch (error) {
    console.error(error);
  }
}

export async function addData(user: FormData) {
  "use server";
  try {
    await axios.post(api, {
      name: user.get("name"),
      age: Number(user.get("age")),
      status: true,
    });
    revalidatePath("/")
  } catch (error) {
    console.error(error);
  }
}

export async function updateData(id: number, user: FormData) {
  "use server";

  try {
    await axios.put(api + "/" + id, {
      name: user.get("name"),
      age: Number(user.get("age")),
      status: true,
    });

    revalidatePath("/");
  } catch (error) {
    console.error(error);
  }
}