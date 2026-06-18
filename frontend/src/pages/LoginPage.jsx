import { zodResolver } from "@hookform/resolvers/zod";
import { Boxes, LockKeyhole, Mail } from "lucide-react";
import { forwardRef } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "../components/ui/Button.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";
import { extractApiErrorMessage } from "../utils/api.js";

const loginSchema = z.object({
  email: z.email("Enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "admin@inventrack.com",
      password: "Admin@123",
    },
  });

  const onSubmit = async (values) => {
    try {
      await login(values);
      toast.success("Welcome back.");
      const redirectTo = location.state?.from?.pathname || "/dashboard";
      navigate(redirectTo, { replace: true });
    } catch (error) {
      toast.error(extractApiErrorMessage(error));
    }
  };

  return (
    <div className="min-h-screen bg-transparent px-4 py-8">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl overflow-hidden rounded-[32px] border border-white/60 bg-white/80 shadow-[0_30px_120px_rgba(15,23,42,0.12)] backdrop-blur lg:grid-cols-[1.1fr_0.9fr]">
        <section className="hidden bg-[linear-gradient(135deg,#0f172a_0%,#1e293b_45%,#f43f5e_100%)] p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur">
              <Boxes size={28} />
            </div>
            <div>
              <p className="text-3xl font-bold">InvenTrack</p>
              <p className="text-sm text-white/70">Inventory visibility for modern teams</p>
            </div>
          </div>

          <div className="max-w-xl">
            <h1 className="text-5xl font-bold leading-tight text-white xl:text-6xl">
              Keep products, stock, and low-stock risk in one place.
            </h1>
            <p className="mt-5 text-base leading-7 text-white/75">
              Admins can create products and update inventory. Members get a clean read-only view
              of stock health, activity, and transaction history.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <DemoCard role="Admin" email="admin@inventrack.com" password="Admin@123" />
            <DemoCard role="Member" email="member@inventrack.com" password="Member@123" />
          </div>
        </section>

        <section className="flex items-center justify-center p-6 md:p-10">
          <div className="w-full max-w-md">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-rose-500">
              Sign In
            </p>
            <h2 className="mt-4 text-4xl font-bold">Access your inventory workspace</h2>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)}>
              <InputField
                label="Email"
                icon={Mail}
                placeholder="admin@inventrack.com"
                error={errors.email?.message}
                {...register("email")}
              />
              <InputField
                label="Password"
                icon={LockKeyhole}
                type="password"
                placeholder="Enter password"
                error={errors.password?.message}
                {...register("password")}
              />
              <Button type="submit" className="w-full py-4 text-base" disabled={isSubmitting}>
                {isSubmitting ? "Signing in..." : "Login to Dashboard"}
              </Button>
            </form>

            <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-500 lg:hidden">
              <p className="font-semibold text-slate-800">Demo credentials</p>
              <p className="mt-2">Admin: admin@inventrack.com / Admin@123</p>
              <p>Member: member@inventrack.com / Member@123</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function DemoCard({ role, email, password }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
      <p className="text-sm font-semibold">{role}</p>
      <p className="mt-2 truncate text-xs text-white/75">{email}</p>
      <p className="mt-1 text-xs text-white/75">{password}</p>
    </div>
  );
}

const InputField = forwardRef(function InputField({ label, icon: Icon, error, ...props }, ref) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-700">{label}</span>
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm focus-within:border-slate-400 focus-within:ring-4 focus-within:ring-slate-100">
        <Icon size={18} className="text-slate-400" />
        <input ref={ref} className="w-full border-none bg-transparent outline-none" {...props} />
      </div>
      {error ? <span className="mt-2 block text-sm text-rose-500">{error}</span> : null}
    </label>
  );
});
