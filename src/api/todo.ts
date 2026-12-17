import axios from "axios";

const api = "https://to-dos-api.softclub.tj/api/todos";
const userApi = "https://to-dos-api.softclub.tj/api/users";

export async function getData(page: number) {
  try {
    const { data } = await axios.get(api + "?pageSize=9&page=" + page);
    return data.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function getUsers() {
  try {
    const { data } = await axios.get(userApi + "?pageSize=100");
    return data.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function postTodo(formData: FormData) {
  try {
    await axios.post(api, formData);
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function putTodo(id: number, body: object) {
  try {
    await axios.put(api + "/" + id, body);
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function deleteTodo(id: number) {
  try {
    await axios.delete(api + "/" + id);
  } catch (error) {
    console.error(error);
    throw error;
  }
}