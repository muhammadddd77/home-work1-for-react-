import axios from "axios";

const api = "https://to-dos-api.softclub.tj/api/users";

export type User = {
  id: number;
  name: string;
  age: number;
  status: boolean;
  createdAt: string;
};

export type UserInput = {
  name: string;
  age: number;
  status: boolean;
};

export async function getData() {
  try {
    const { data } = await axios.get(api);
    return data.data;
  } catch (error) {
    console.error(error);
  }
}

export async function addData(user: UserInput) {
  try {
    await axios.post(api, user);
  } catch (error) {
    console.error(error);
  }
}

export async function editData(id: number, user: UserInput) {
  try {
    await axios.put(api + "/" + id, user);
  } catch (error) {
    console.error(error);
  }
}

export async function deleteData(id: number) {
  try {
    await axios.delete(api + "/" + id);
  } catch (error) {
    console.error(error);
  }
}
