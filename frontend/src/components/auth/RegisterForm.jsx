
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  User,
  Mail,
  Phone,
  Lock,
  MapPin,
  Sprout,
  ArrowRight,
  Loader2,
} from "lucide-react";
import InputField from "./InputField";
import { registerUser } from "../../services/authServices";
import indiaStatesDistricts from "../../Data/indiaStatesDistricts.json";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[6-9]\d{9}$/;

const states = [...indiaStatesDistricts].sort((a, b) =>
  a.name.localeCompare(b.name)
);

function RegisterForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    state: "",
    district: "",
    village: "",
    farmSize: "",
    farmSizeUnit: "Acre",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const selectedState = states.find(
    (item) => item.name === formData.state
  );

  const districts = selectedState?.districts || [];

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone" && !/^\d*$/.test(value)) return;
    if (name === "phone" && value.length > 10) return;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "state" ? { district: "" } : {}),
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }

    if (name === "state" && errors.district) {
      setErrors((prev) => ({ ...prev, district: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Name must be at least 2 characters.";
    }

    if (!EMAIL_REGEX.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!PHONE_REGEX.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number.";
    }

    ["state", "district", "village"].forEach((field) => {
      if (!formData[field].trim()) {
        newErrors[field] =
          `${field.charAt(0).toUpperCase() + field.slice(1)} is required.`;
      }
    });

    if (!formData.farmSize || !Number.isFinite(Number(formData.farmSize)) || Number(formData.farmSize) <= 0) {
      newErrors.farmSize = "Enter a valid farm size.";
    }

    if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    }

    if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting || !validateForm()) {
      toast.error("Please check the highlighted fields.");
      return;
    }

    setIsSubmitting(true);

    const payload = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone,
      state: formData.state.trim(),
      district: formData.district.trim(),
      village: formData.village.trim(),
      farmSize: Number(formData.farmSize),
      farmSizeUnit: formData.farmSizeUnit,
      password: formData.password,
    };

    try {
      await registerUser(payload);
      toast.success("Account created successfully! Please log in.");
      navigate("/login", { replace: true });
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        error.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <InputField
        label="Full Name"
        name="fullName"
        placeholder="e.g. Ramesh Kumar"
        value={formData.fullName}
        onChange={handleChange}
        error={errors.fullName}
        disabled={isSubmitting}
        icon={User}
        required
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <InputField
          label="Email"
          type="email"
          name="email"
          placeholder="ramesh@example.com"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          disabled={isSubmitting}
          icon={Mail}
          required
        />

        <InputField
          label="Phone Number"
          type="tel"
          name="phone"
          placeholder="9876543210"
          value={formData.phone}
          onChange={handleChange}
          error={errors.phone}
          disabled={isSubmitting}
          icon={Phone}
          required
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
            State / Union Territory <span className="text-emerald-600">*</span>
          </label>

          <select
            name="state"
            value={formData.state}
            onChange={handleChange}
            disabled={isSubmitting}
            className="w-full text-sm py-3 px-4 border border-slate-200 rounded-xl bg-slate-50/50 text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10"
          >
            <option value="">Select State / UT</option>
            {states.map((state) => (
              <option key={state.code} value={state.name}>
                {state.name}
              </option>
            ))}
          </select>

          {errors.state && (
            <p className="text-xs text-red-500">{errors.state}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
            District <span className="text-emerald-600">*</span>
          </label>

          <select
            name="district"
            value={formData.district}
            onChange={handleChange}
            disabled={isSubmitting || !formData.state}
            className="w-full text-sm py-3 px-4 border border-slate-200 rounded-xl bg-slate-50/50 text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <option value="">
              {formData.state ? "Select District" : "Select State First"}
            </option>

            {districts.map((district) => (
              <option key={district.code} value={district.name}>
                {district.name}
              </option>
            ))}
          </select>

          {errors.district && (
            <p className="text-xs text-red-500">{errors.district}</p>
          )}
        </div>
      </div>

      <InputField
        label="Village"
        name="village"
        placeholder="Enter your village"
        value={formData.village}
        onChange={handleChange}
        error={errors.village}
        disabled={isSubmitting}
        icon={MapPin}
        required
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <InputField
          label="Farm Size"
          name="farmSize"
          type="number"
          placeholder="e.g. 5"
          value={formData.farmSize}
          onChange={handleChange}
          error={errors.farmSize}
          disabled={isSubmitting}
          icon={Sprout}
          required
        />

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Farm Size Unit <span className="text-emerald-600">*</span>
          </label>

          <select
            name="farmSizeUnit"
            value={formData.farmSizeUnit}
            onChange={handleChange}
            disabled={isSubmitting}
            className="w-full text-sm py-3 px-4 border border-slate-200 rounded-xl bg-slate-50/50 text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10"
          >
            <option value="Acre">Acre</option>
            <option value="Hectare">Hectare</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <InputField
          label="Password"
          type="password"
          name="password"
          placeholder="Min 8 characters"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          disabled={isSubmitting}
          icon={Lock}
          required
        />

        <InputField
          label="Confirm Password"
          type="password"
          name="confirmPassword"
          placeholder="Re-enter password"
          value={formData.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          disabled={isSubmitting}
          icon={Lock}
          required
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className="w-full mt-3 bg-emerald-700 hover:bg-emerald-800 disabled:bg-emerald-400 text-white py-3.5 px-6 rounded-xl font-semibold shadow-md shadow-emerald-700/20 transition-all duration-200 flex items-center justify-center gap-2 focus:ring-4 focus:ring-emerald-700/20 active:scale-[0.99]"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Creating Account...</span>
          </>
        ) : (
          <>
            <span>Register Now</span>
            <ArrowRight size={18} />
          </>
        )}
      </button>

      <p className="text-center text-sm text-slate-600 pt-2">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-semibold text-emerald-700 hover:text-emerald-800 hover:underline transition-colors"
        >
          Log in
        </Link>
      </p>
    </form>
  );
}

export default RegisterForm;
