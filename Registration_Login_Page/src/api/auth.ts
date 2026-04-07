import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:3000/api/auth"
});


interface AuthData{
 username?:string;
 email?:string;
 password:string;
}
export const registerUser = (data:AuthData) => API.post("/register",data)
export const loginUser = (data:AuthData) => API.post("/login",data)