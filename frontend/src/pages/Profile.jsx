// import { useState } from "react";
// import {
//   FaLock,
//   FaEye,
//   FaEyeSlash,
//   FaShieldAlt,
// } from "react-icons/fa";

// function PasswordInput({
//   name,
//   placeholder,
//   value,
//   showPassword,
//   setShowPassword,
//   onChange,
// }) {
//   return (
//     <div className="relative">
//       <input
//         type={showPassword ? "text" : "password"}
//         name={name}
//         value={value}
//         onChange={onChange}
//         placeholder={placeholder}
//         className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition"
//       />

//       <button
//         type="button"
//         onClick={() => setShowPassword(!showPassword)}
//         className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-green-700"
//       >
//         {showPassword ? <FaEyeSlash /> : <FaEye />}
//       </button>
//     </div>
//   );
// }

// function Profile() {
//   const [showCurrentPassword, setShowCurrentPassword] = useState(false);
//   const [showNewPassword, setShowNewPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const [formData, setFormData] = useState({
//     currentPassword: "",
//     newPassword: "",
//     confirmPassword: "",
//   });

//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));

//     setMessage("");
//     setError("");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     setMessage("");
//     setError("");

//     if (
//       !formData.currentPassword ||
//       !formData.newPassword ||
//       !formData.confirmPassword
//     ) {
//       setError("Please fill all password fields.");
//       return;
//     }

//     if (formData.newPassword.length < 6) {
//       setError("New password must be at least 6 characters long.");
//       return;
//     }

//     if (formData.newPassword !== formData.confirmPassword) {
//       setError("New password and confirm password do not match.");
//       return;
//     }

//     try {
//       setLoading(true);

//       const token = localStorage.getItem("token");

//       const response = await fetch(
//         "http://localhost:5000/api/v1/auth/change-password",
//         {
//           method: "PUT",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//           body: JSON.stringify(formData),
//         }
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(
//           data.message || "Failed to update password."
//         );
//       }

//       setMessage(data.message);

//       setFormData({
//         currentPassword: "",
//         newPassword: "",
//         confirmPassword: "",
//       });
//     } catch (error) {
//       setError(error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#F8FAF7] py-10 px-4">
//       <div className="max-w-5xl mx-auto">

//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold text-[#1B4332]">
//             My Profile
//           </h1>

//           <p className="text-gray-500 mt-2">
//             Manage your account and security settings.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

//           {/* Security Card */}
//           <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">

//             <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto">
//               <FaShieldAlt className="text-3xl text-green-700" />
//             </div>

//             <h2 className="text-xl font-bold text-center text-gray-800 mt-4">
//               Account Security
//             </h2>

//             <p className="text-sm text-gray-500 text-center mt-2">
//               Keep your account secure by using a strong password.
//             </p>

//           </div>

//           {/* Change Password */}
//           <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-8">

//             <div className="flex items-center gap-3 mb-6">

//               <div className="w-11 h-11 rounded-lg bg-green-100 flex items-center justify-center">
//                 <FaLock className="text-green-700" />
//               </div>

//               <div>
//                 <h2 className="text-xl font-bold text-gray-800">
//                   Change Password
//                 </h2>

//                 <p className="text-sm text-gray-500">
//                   Update your password to keep your account secure.
//                 </p>
//               </div>

//             </div>

//             {/* Success Message */}
//             {message && (
//               <div className="mb-5 p-3 rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm">
//                 {message}
//               </div>
//             )}

//             {/* Error Message */}
//             {error && (
//               <div className="mb-5 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
//                 {error}
//               </div>
//             )}

//             <form
//               onSubmit={handleSubmit}
//               className="space-y-5"
//             >

//               {/* Current Password */}
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">
//                   Current Password
//                 </label>

//                 <PasswordInput
//                   name="currentPassword"
//                   placeholder="Enter your current password"
//                   value={formData.currentPassword}
//                   showPassword={showCurrentPassword}
//                   setShowPassword={setShowCurrentPassword}
//                   onChange={handleChange}
//                 />
//               </div>

//               {/* New Password */}
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">
//                   New Password
//                 </label>

//                 <PasswordInput
//                   name="newPassword"
//                   placeholder="Enter your new password"
//                   value={formData.newPassword}
//                   showPassword={showNewPassword}
//                   setShowPassword={setShowNewPassword}
//                   onChange={handleChange}
//                 />

//                 <p className="text-xs text-gray-500 mt-2">
//                   Password must contain at least 6 characters.
//                 </p>
//               </div>

//               {/* Confirm Password */}
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">
//                   Confirm New Password
//                 </label>

//                 <PasswordInput
//                   name="confirmPassword"
//                   placeholder="Confirm your new password"
//                   value={formData.confirmPassword}
//                   showPassword={showConfirmPassword}
//                   setShowPassword={setShowConfirmPassword}
//                   onChange={handleChange}
//                 />
//               </div>

//               {/* Submit */}
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full sm:w-auto px-7 py-3 rounded-lg bg-green-700 text-white font-semibold hover:bg-green-800 transition disabled:opacity-60 disabled:cursor-not-allowed"
//               >
//                 {loading
//                   ? "Updating..."
//                   : "Update Password"}
//               </button>

//             </form>

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Profile;






















import { useEffect, useState } from "react";
import {
  FaLock,
  FaEye,
  FaEyeSlash,
  FaShieldAlt,
  FaUser,
  FaSave,
} from "react-icons/fa";
import toast from "react-hot-toast";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import indiaStatesDistricts from "../Data/indiaStatesDistricts.json";

const states = [...indiaStatesDistricts].sort((a, b) =>
  a.name.localeCompare(b.name)
);

function PasswordInput({
  name,
  placeholder,
  value,
  showPassword,
  setShowPassword,
  onChange,
}) {
  return (
    <div className="relative">
      <input
        type={showPassword ? "text" : "password"}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition"
      />

      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-green-700"
      >
        {showPassword ? <FaEyeSlash /> : <FaEye />}
      </button>
    </div>
  );
}

function Profile() {
  const { login } = useAuth();

  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    phone: "",
    state: "",
    district: "",
    village: "",
    farmSize: "",
    farmSizeUnit: "Acre",
  });

  const [loadingProfile, setLoadingProfile] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [passwordLoading, setPasswordLoading] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const selectedState = states.find(
    (item) => item.name === profile.state
  );

  const districts = selectedState?.districts || [];

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/auth/me");
        const user = response.data.data;

        setProfile({
          fullName: user.fullName || "",
          email: user.email || "",
          phone: user.phone || "",
          state: user.state || "",
          district: user.district || "",
          village: user.village || "",
          farmSize: user.farmSize ?? "",
          farmSizeUnit: user.farmSizeUnit || "Acre",
        });
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Failed to load profile."
        );
      } finally {
        setLoadingProfile(false);
      }
    };

    fetchProfile();
  }, []);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "state" ? { district: "" } : {}),
    }));
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();

    if (
      !profile.email.trim() ||
      !profile.phone.trim() ||
      !profile.state ||
      !profile.district ||
      !profile.village.trim() ||
      !profile.farmSize
    ) {
      toast.error("Please fill all required fields.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(profile.phone)) {
      toast.error("Enter a valid 10-digit mobile number.");
      return;
    }

    if (
      !Number.isFinite(Number(profile.farmSize)) ||
      Number(profile.farmSize) <= 0
    ) {
      toast.error("Enter a valid farm size.");
      return;
    }

    try {
      setSavingProfile(true);

      const payload = {
        email: profile.email.trim().toLowerCase(),
        phone: profile.phone.trim(),
        state: profile.state,
        district: profile.district,
        village: profile.village.trim(),
        farmSize: Number(profile.farmSize),
        farmSizeUnit: profile.farmSizeUnit,
      };

      const response = await api.put("/auth/update-profile", payload);
      const updatedUser = response.data.data;
      const token = localStorage.getItem("token");

      login(token, updatedUser);

      setProfile({
        fullName: updatedUser.fullName || "",
        email: updatedUser.email || "",
        phone: updatedUser.phone || "",
        state: updatedUser.state || "",
        district: updatedUser.district || "",
        village: updatedUser.village || "",
        farmSize: updatedUser.farmSize ?? "",
        farmSizeUnit: updatedUser.farmSizeUnit || "Acre",
      });

      toast.success(response.data.message || "Profile updated successfully.");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update profile."
      );
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswordData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    const {
      currentPassword,
      newPassword,
      confirmPassword,
    } = passwordData;

    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("Please fill all password fields.");
      return;
    }

    if (newPassword.length < 6) {
      toast.error("New password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    try {
      setPasswordLoading(true);

      const response = await api.put("/auth/change-password", {
        currentPassword,
        newPassword,
        confirmPassword,
      });

      toast.success(
        response.data.message || "Password updated successfully."
      );

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update password."
      );
    } finally {
      setPasswordLoading(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition bg-white";

  if (loadingProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAF7]">
        <p className="text-green-800 font-semibold">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAF7] py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#1B4332]">
            My Profile
          </h1>
          <p className="text-gray-500 mt-2">
            Manage your personal information and security settings.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 h-fit">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto">
              <FaShieldAlt className="text-3xl text-green-700" />
            </div>

            <h2 className="text-xl font-bold text-center text-gray-800 mt-4">
              Account Security
            </h2>

            <p className="text-sm text-gray-500 text-center mt-2">
              Keep your account information accurate and your password secure.
            </p>

            <div className="mt-6 border-t pt-5">
              <p className="text-xs text-gray-500 uppercase font-semibold">
                Registered Name
              </p>
              <p className="font-semibold text-gray-800 mt-1">
                {profile.fullName}
              </p>
              <p className="text-xs text-gray-400 mt-2">
                Full name cannot be changed.
              </p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-lg bg-green-100 flex items-center justify-center">
                  <FaUser className="text-green-700" />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    Profile Information
                  </h2>
                  <p className="text-sm text-gray-500">
                    Update your contact and farming details.
                  </p>
                </div>
              </div>

              <form onSubmit={handleProfileSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    value={profile.fullName}
                    disabled
                    className={`${inputClass} bg-gray-100 text-gray-500 cursor-not-allowed`}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={profile.email}
                      onChange={handleProfileChange}
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={profile.phone}
                      onChange={(e) => {
                        if (/^\d*$/.test(e.target.value) && e.target.value.length <= 10) {
                          handleProfileChange(e);
                        }
                      }}
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      State / Union Territory *
                    </label>
                    <select
                      name="state"
                      value={profile.state}
                      onChange={handleProfileChange}
                      className={inputClass}
                      required
                    >
                      <option value="">Select State / UT</option>
                      {states.map((state) => (
                        <option key={state.code} value={state.name}>
                          {state.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      District *
                    </label>
                    <select
                      name="district"
                      value={profile.district}
                      onChange={handleProfileChange}
                      disabled={!profile.state}
                      className={`${inputClass} disabled:bg-gray-100`}
                      required
                    >
                      <option value="">Select District</option>
                      {districts.map((district) => (
                        <option key={district.code} value={district.name}>
                          {district.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Village *
                  </label>
                  <input
                    name="village"
                    value={profile.village}
                    onChange={handleProfileChange}
                    placeholder="Enter your village"
                    className={inputClass}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Farm Size *
                    </label>
                    <input
                      type="number"
                      name="farmSize"
                      min="0.01"
                      step="any"
                      value={profile.farmSize}
                      onChange={handleProfileChange}
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Farm Size Unit *
                    </label>
                    <select
                      name="farmSizeUnit"
                      value={profile.farmSizeUnit}
                      onChange={handleProfileChange}
                      className={inputClass}
                    >
                      <option value="Acre">Acre</option>
                      <option value="Hectare">Hectare</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={savingProfile}
                  className="w-full sm:w-auto px-7 py-3 rounded-lg bg-green-700 text-white font-semibold hover:bg-green-800 transition disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  <FaSave />
                  {savingProfile ? "Saving..." : "Save Profile"}
                </button>
              </form>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-lg bg-green-100 flex items-center justify-center">
                  <FaLock className="text-green-700" />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    Change Password
                  </h2>
                  <p className="text-sm text-gray-500">
                    Update your password to keep your account secure.
                  </p>
                </div>
              </div>

              <form onSubmit={handlePasswordSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Current Password
                  </label>
                  <PasswordInput
                    name="currentPassword"
                    placeholder="Enter your current password"
                    value={passwordData.currentPassword}
                    showPassword={showCurrentPassword}
                    setShowPassword={setShowCurrentPassword}
                    onChange={handlePasswordChange}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    New Password
                  </label>
                  <PasswordInput
                    name="newPassword"
                    placeholder="Enter your new password"
                    value={passwordData.newPassword}
                    showPassword={showNewPassword}
                    setShowPassword={setShowNewPassword}
                    onChange={handlePasswordChange}
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    Password must contain at least 6 characters.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Confirm New Password
                  </label>
                  <PasswordInput
                    name="confirmPassword"
                    placeholder="Confirm your new password"
                    value={passwordData.confirmPassword}
                    showPassword={showConfirmPassword}
                    setShowPassword={setShowConfirmPassword}
                    onChange={handlePasswordChange}
                  />
                </div>

                <button
                  type="submit"
                  disabled={passwordLoading}
                  className="w-full sm:w-auto px-7 py-3 rounded-lg bg-green-700 text-white font-semibold hover:bg-green-800 transition disabled:opacity-60"
                >
                  {passwordLoading ? "Updating..." : "Update Password"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
