import axios from "axios";

const api = "https://to-dos-api.softclub.tj/api/users";

export type User = {
  id: number;
  name: string;
  age: number;
  status: boolean;
};

export async function getData(): Promise<User[] | undefined> {
  try {
    const { data } = await axios.get(api);
    return data.data;
  } catch (error) {
    console.error(error);
  }
}
