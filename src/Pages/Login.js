import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

const Login = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    navigate("/profile");
  };

  return (
    <div className="login-container">
      <p className="login-title">Signin to your PopX account</p>
      <p className="login-text">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label className="login-email">Email Address</label>
        <input
          className="login-input-email"
          type="text"
          {...register("email")}
          placeholder="Enter Email Address"
        />
        {errors.email && (
          <p className="login-email-error">{errors.email.message}</p>
        )}

        <label className="login-password">Password</label>
        <input
          className="login-input-password"
          type="password"
          {...register("password")}
          placeholder="Enter Password"
        />
        {errors.password && (
          <p className="login-password-error">{errors.password.message}</p>
        )}

        <button className="login-btn" type="submit">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
