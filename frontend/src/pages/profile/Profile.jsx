import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getUserById, updateUser } from "../../services/userService";
import { getDashboardStats } from "../../services/dashboardService";

// Decode JWT payload to get userId
function parseJwt(token) {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return null;
  }
}

function Profile() {
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState(null);
  const [stats, setStats] = useState({ totalProjects: 0, totalFiles: 0, totalReviews: 0 });

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const payload = parseJwt(token);
      // Spring sets `sub` as email; we use the stored userId fallback
      const storedId = localStorage.getItem("userId");
      if (storedId) {
        setUserId(Number(storedId));
        loadUser(Number(storedId));
      }
    }
    loadStats();
    setLoading(false);
  }, []);

  const loadUser = async (id) => {
    try {
      const user = await getUserById(id);
      setValue("name", user.name);
      setValue("email", user.email);
    } catch {
      toast.error("Could not load profile.");
    }
  };

  const loadStats = async () => {
    try {
      const res = await getDashboardStats();
      setStats(res.data);
    } catch {
      // stats are optional
    }
  };

  const onSubmit = async (data) => {
    if (!userId) {
      toast.error("User ID not found. Please log out and log in again.");
      return;
    }
    try {
      await updateUser(userId, data);
      toast.success("Profile updated successfully!");
      localStorage.setItem("userName", data.name);
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed.");
    }
  };

  if (loading) return <DashboardLayout><p>Loading...</p></DashboardLayout>;

  return (
    <DashboardLayout>
      <h2 className="mb-4">My Profile</h2>

      <div className="row">
        {/* Stats summary */}
        <div className="col-md-4 mb-4">
          <div className="card shadow border-0 h-100">
            <div className="card-body">
              <h5 className="card-title mb-4">📊 Activity Summary</h5>
              <ul className="list-group list-group-flush">
                <li className="list-group-item d-flex justify-content-between">
                  <span>Projects</span>
                  <strong>{stats.totalProjects}</strong>
                </li>
                <li className="list-group-item d-flex justify-content-between">
                  <span>Files Uploaded</span>
                  <strong>{stats.totalFiles}</strong>
                </li>
                <li className="list-group-item d-flex justify-content-between">
                  <span>AI Reviews</span>
                  <strong>{stats.totalReviews}</strong>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Profile form */}
        <div className="col-md-8 mb-4">
          <div className="card shadow border-0">
            <div className="card-body">
              <h5 className="card-title mb-4">✏️ Update Profile</h5>

              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    {...register("name", { required: "Name is required" })}
                  />
                  <small className="text-danger">{errors.name?.message}</small>
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    {...register("email", { required: "Email is required" })}
                  />
                  <small className="text-danger">{errors.email?.message}</small>
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    New Password{" "}
                    <small className="text-muted">(leave blank to keep current)</small>
                  </label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="New password"
                    {...register("password", {
                      minLength: { value: 6, message: "Minimum 6 characters" },
                    })}
                  />
                  <small className="text-danger">{errors.password?.message}</small>
                </div>

                <div className="d-flex justify-content-end">
                  <button
                    className="btn btn-primary px-5"
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Profile;
