import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import "./Signup.css";
import { useNavigate } from "react-router-dom";

const signupSchema = z.object({
  fullName: z.string().min(1, "Full Name is required"),
  phone: z
    .string()
    .length(10, "Phone number must be exactly 10 digits")
    .regex(/^\d+$/, "Phone number must contain only numbers"),

  email: z.string().email("Invalid email"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least 1 capital letter")
    .regex(/[0-9]/, "Password must contain at least 1 number"),
  isAgency: z.enum(["yes", "no"]).default("yes"),
});

const Signup = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      isAgency: "yes",
    },
  });

  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    navigate("/profile");
  };

  return (
    <div className="signup-container">
      <p className="signup-title">Create your PopX account</p>

      <form onSubmit={handleSubmit(onSubmit)} className="signup-form">
        <label className="label-fullname" htmlFor="fullName">
          Full Name<span className="required">*</span>
        </label>
        <input
          type="text"
          id="fullName"
          placeholder="Enter your full name"
          className="input-fullname"
          {...register("fullName")}
        />
        {errors.fullName && (
          <p className="error-fullname">{errors.fullName.message}</p>
        )}

        <label className="label-phone" htmlFor="phone">
          Phone Number<span className="required">*</span>
        </label>
        <input
          type="text"
          id="phone"
          placeholder="Enter your phone number"
          className="input-phone"
          {...register("phone")}
        />
        {errors.phone && <p className="error-phone">{errors.phone.message}</p>}

        <label className="label-email" htmlFor="email">
          Email Address<span className="required">*</span>
        </label>
        <input
          type="email"
          id="email"
          placeholder="Enter your Email address"
          className="input-email"
          {...register("email")}
        />
        {errors.email && <p className="error-email">{errors.email.message}</p>}

        <label className="label-password" htmlFor="password">
          Password<span className="required">*</span>
        </label>
        <div className="password-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            id="password"
            placeholder="Enter your password"
            className="input-password"
            {...register("password")}
          />
        </div>
        {errors.password && (
          <p className="error-password">{errors.password.message}</p>
        )}

        <label className="label-company" htmlFor="company">
          Company Name
        </label>
        <input
          type="text"
          id="company"
          placeholder="Enter your company name"
          className="input-company"
          {...register("company")}
        />

        <label className="label-agency">
          Are you an Agency?<span className="required">*</span>
        </label>
        <label className="label-yes">
          <input type="radio" value="yes" {...register("isAgency")} />
          Yes
        </label>
        <label className="label-no">
          <input type="radio" value="no" {...register("isAgency")} />
          No
        </label>

        <button type="submit" className="submit-btn">
          Create Account
        </button>
      </form>
    </div>
  );
};

export default Signup;
