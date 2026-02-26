import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { Status } from "../consent/status";

interface MyFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

const baseUrl = axios.create({
  baseURL: "http://localhost:8086/api/v1/auth",
  timeout: 9000,
  headers: {
      "Content-Type": "application/json",
  },
});

const SignupPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<MyFormData>({
    firstName: "",
    lastName: "",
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
      const res = await baseUrl.post("/signup",formData);

      console.log(res);

      if (res.status === 201) {
        toast.success(Status.SUCCESS);

        setTimeout(() => {
          navigate("/login");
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
        <p className="text-center font-bold text-2xl mb-3 ">Signup</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="firstName">First Name</label>
            <input
              onChange={handleChange}
              placeholder="Enter FirstName"
              name="firstName"
              id="firstName"
              type="text"
              className="border-white border-[2px] border-r-2 py-1 px-3 w-[300px] rounded-sm"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="lastName">Last Name</label>
            <input
              onChange={handleChange}
              placeholder="Enter FirstName"
              name="lastName"
              id="lastName"
              type="text"
              className="border-white border-[2px] border-r-2 py-1 px-3 w-[300px] rounded-sm"
            />
          </div>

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
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignupPage;
