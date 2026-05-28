import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Loader2, Lock, Mail, ShieldAlert } from "lucide-react";
import toast from "react-hot-toast";
import { useAuthStore } from "../store/useAuthStore";
import AuthImagePattern from "../components/AuthImagePattern";

const AdminLoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  
  const navigate = useNavigate();
  const { setAuthUser } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.email || !formData.password) {
      return toast.error("All fields are required");
    }

    setLoading(true);

    try {
      // In a real app, you would make an API call to authenticate the admin
      // For demo purposes, we'll use a hardcoded check
      setTimeout(() => {
        // Demo admin credentials (in real app, this would be handled by your backend)
        if (formData.email === "admin@ngp.edu" && formData.password === "admin123") {
          // Mock admin user object
          const adminUser = {
            id: "admin-1",
            email: formData.email,
            fullName: "Admin User",
            role: "admin",
            userType: "admin"
          };
          
          // Set the admin user in auth store
          setAuthUser(adminUser);
          
          // Store in localStorage (similar to how your auth system might work)
          localStorage.setItem("auth-user", JSON.stringify(adminUser));
          
          toast.success("Admin login successful!");
          navigate("/admin/dashboard");
        } else {
          toast.error("Invalid admin credentials");
        }
        setLoading(false);
      }, 1000);
    } catch (error) {
      toast.error("Login failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="h-screen grid lg:grid-cols-2">
      {/* Left Side - Form */}
      <div className="flex flex-col justify-center items-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="flex flex-col items-center gap-2 group">
              <div
                className="w-12 h-12 rounded-xl bg-error/10 flex items-center justify-center group-hover:bg-error/20
              transition-colors"
              >
                <ShieldAlert className="w-6 h-6 text-error" />
              </div>
              <h1 className="text-2xl font-bold mt-2">Admin Access</h1>
              <p className="text-base-content/60">Sign in to admin dashboard</p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Admin Email</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-base-content/40" />
                </div>
                <input
                  type="email"
                  className="input input-bordered w-full pl-10"
                  placeholder="admin@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Password</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-base-content/40" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  className="input input-bordered w-full pl-10"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-base-content/40" />
                  ) : (
                    <Eye className="h-5 w-5 text-base-content/40" />
                  )}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-error w-full" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Verifying...
                </>
              ) : (
                "Admin Login"
              )}
            </button>
          </form>

          <div className="text-center">
            <p className="text-base-content/60">
              Regular user?{" "}
              <Link to="/login" className="link link-primary">
                User Login
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Image/Pattern */}
      <AuthImagePattern
        title={"Admin Access Only"}
        subtitle={"Secure login required. This area is restricted to authorized administrators."}
      />
    </div>
  );
};

export default AdminLoginPage;