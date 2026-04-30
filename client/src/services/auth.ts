import API from "./axios";

type LoginData = {
  email: string;
  password: string;
};
type SignupData = {
  username: string;
  email: string;
  password: string;
};

type LoginResponse = {
  message: string;
  _id: string;
};

type SignupResponse = {
  message: string;
};
const signup = async (data: SignupData): Promise<SignupResponse> => {
  const res = await API.post("/signup", data);
  return res.data;
};

const login = async (data: LoginData): Promise<LoginResponse> => {
  const res = await API.post("/login", data);
  return res.data;
};

const forgetPassword = async (email: string): Promise<unknown> => {
  const res = await API.post("/forget-password", { email });
  return res.data;
};

const verifyOTP = async (otp: number) => {
  const res = await API.post("/otp-verify", { otp });
  return res.data;
};

const changePassword = async (password: string) => {
  const res = await API.post("/change-password", { password });
  return res.data;
};

export { signup, login, forgetPassword, verifyOTP, changePassword };
