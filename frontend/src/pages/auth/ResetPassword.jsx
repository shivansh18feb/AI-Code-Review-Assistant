import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast, ToastContainer } from "react-toastify";
import { resetPassword } from "../../services/userService";

function ResetPassword() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await resetPassword(data);
      toast.success("Password reset successfully! You can now log in.");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to reset password."
      );
    }
  };

  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">
      <ToastContainer />
      <div className="card shadow p-4" style={{ width: "420px" }}>
        <h2 className="text-center mb-2">Reset Password</h2>
        <p className="text-center text-muted mb-4">
          Enter your email and choose a new password.
        </p>

        <form onSubmit={handleSubmit(onSubmit)}>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your registered email"
              {...register("email", { required: "Email is required" })}
            />
            <small className="text-danger">{errors.email?.message}</small>
          </div>

          {/* New Password */}
          <div className="mb-3">
            <label className="form-label">New Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Minimum 6 characters"
              {...register("newPassword", {
                required: "New password is required",
                minLength: { value: 6, message: "Minimum 6 characters" },
              })}
            />
            <small className="text-danger">{errors.newPassword?.message}</small>
          </div>

          {/* Confirm Password */}
          <div className="mb-3">
            <label className="form-label">Confirm New Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Re-enter new password"
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: (val) =>
                  val === watch("newPassword") || "Passwords do not match",
              })}
            />
            <small className="text-danger">
              {errors.confirmPassword?.message}
            </small>
          </div>

          <button
            className="btn btn-primary w-100"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Resetting..." : "Reset Password"}
          </button>
        </form>

        <p className="text-center mt-3">
          Remembered it?{" "}
          <Link to="/login">Back to Login</Link>
        </p>
      </div>
    </div>
  );
}

export default ResetPassword;
