import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { Status } from "../consent/status";

interface MyFormData {
 
  email: string;
  password: string;
}

const baseUrl = axios.create({
  baseURL: "/ap1/v1/auth",
  timeout: 1000,
  headers: {
    "X-Custom-Header": "foobar",
  },
});

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<MyFormData>({

    email: "",
    password: "",
  });

  const handleChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = ev.target;
    setFormData({
      ...formData,
      [name as keyof MyFormData]: value,
    });
  };

  console.log(formData);

  const handleSubmit = async (
    ev: React.SyntheticEvent<HTMLFormElement>
  ): Promise<void> => {
    ev.preventDefault();
    try {
      const res = await baseUrl.post("/login");

      if (res.status === 200) {
        toast.success(Status.SUCCESS);

        setTimeout(() => {
          navigate("/");
        }, 1000);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-full h-[100vh] flex justify-center items-center bg-black">
      <Toaster position="top-right" />

      <div className="border-[2px] px-9 py-5 border-gray-300 rounded-lg text-white">
        <p className="text-center font-bold text-2xl mb-3 ">Login</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      

          <div className="flex flex-col gap-1">
            <label htmlFor="email">Email </label>
            <input
              onChange={handleChange}
              placeholder="Enter Email"
              name="email"
              id="email"
              type="email"
              className="border-white border-[2px] border-r-2 py-1 px-3 w-[300px] rounded-sm"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="password">Password</label>
            <input
              onChange={handleChange}
              placeholder="Enter Password"
              name="password"
              id="password"
              type="password"
              className="border-white border-[2px] border-r-2 py-1 px-3 w-[300px] rounded-sm"
            />
          </div>

          <button
            type="submit"
            className="bg-red-600 text-white hover:bg-red-700  py-2 mt-3 w-[300px] rounded-sm"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
