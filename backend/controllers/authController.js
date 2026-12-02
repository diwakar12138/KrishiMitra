const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const crypto = require("crypto");
const transporter = require("../config/nodemailer");
const validator = require("validator");

const registerUser = async (req, res) => {
    try {
        const {
            fullName,
            email,
            password,
            phone,
            state,
            district,
            village,
            farmSize,
            farmSizeUnit
        } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email already registered."
            });
        }

        const existingPhone = await User.findOne({ phone });

        if (existingPhone) {
            return res.status(409).json({
                success: false,
                message: "Phone number already registered."
            });
        }

        const user = await User.create({
            fullName,
            email,
            password,
            phone,
            state,
            district,
            village,
            farmSize: Number(farmSize),
            farmSizeUnit
        });

        const token = generateToken(user._id);

        return res.status(201).json({
            success: true,
            message: "User registered successfully.",
            token,
            data: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                phone: user.phone,
                state: user.state,
                district: user.district,
                village: user.village,
                farmSize: user.farmSize,
                farmSizeUnit: user.farmSizeUnit,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Register Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};







const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check required fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and Password are required."
            });
        }

        // Find user
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        // Compare password
        const isMatch = await user.comparePassword(password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        // Generate token
        const token = generateToken(user._id);

        return res.status(200).json({
            success: true,
            message: "Login successful.",
            token,
            data: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                phone: user.phone,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};


const getCurrentUser = async (req, res) => {
    return res.status(200).json({
        success: true,
        data: req.user
    });
};



const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword, confirmPassword } = req.body;

        // Check required fields
        if (!currentPassword || !newPassword || !confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "All password fields are required."
            });
        }

        // Check new password and confirm password
        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "New password and confirm password do not match."
            });
        }

        // Check minimum password length
        if (newPassword.length < 6) {
            return res.status(400).json({
                success: false,
                message: "New password must be at least 6 characters long."
            });
        }

        // Get logged-in user
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        // Verify current password
        const isMatch = await user.comparePassword(currentPassword);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Current password is incorrect."
            });
        }

        // Prevent using the same password
        const isSamePassword = await user.comparePassword(newPassword);

        if (isSamePassword) {
            return res.status(400).json({
                success: false,
                message: "New password must be different from current password."
            });
        }

        // Set new password
        // User model pre-save hook will automatically hash it
        user.password = newPassword;

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Password updated successfully."
        });

    } catch (error) {
        console.error("Change Password Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};





const updateProfile = async (req, res) => {
    try {
        const {
            email,
            phone,
            state,
            district,
            village,
            farmSize,
            farmSizeUnit
        } = req.body;

        if (
            !email?.trim() ||
            !phone?.trim() ||
            !state?.trim() ||
            !district?.trim() ||
            !village?.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required profile fields."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const normalizedPhone = phone.trim();

        if (!validator.isEmail(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address."
            });
        }

        if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid 10-digit mobile number."
            });
        }

        if (
            farmSize === undefined ||
            !Number.isFinite(Number(farmSize)) ||
            Number(farmSize) <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid farm size."
            });
        }

        if (!["Acre", "Hectare"].includes(farmSizeUnit)) {
            return res.status(400).json({
                success: false,
                message: "Invalid farm size unit."
            });
        }

        const existingEmail = await User.findOne({
            email: normalizedEmail,
            _id: { $ne: req.user._id }
        });

        if (existingEmail) {
            return res.status(409).json({
                success: false,
                message: "This email is already registered."
            });
        }

        const existingPhone = await User.findOne({
            phone: normalizedPhone,
            _id: { $ne: req.user._id }
        });

        if (existingPhone) {
            return res.status(409).json({
                success: false,
                message: "This phone number is already registered."
            });
        }

        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        user.email = normalizedEmail;
        user.phone = normalizedPhone;
        user.state = state.trim();
        user.district = district.trim();
        user.village = village.trim();
        user.farmSize = Number(farmSize);
        user.farmSizeUnit = farmSizeUnit;

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully.",
            data: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                phone: user.phone,
                state: user.state,
                district: user.district,
                village: user.village,
                farmSize: user.farmSize,
                farmSizeUnit: user.farmSizeUnit,
                role: user.role,
                profileImage: user.profileImage
            }
        });

    } catch (error) {
        console.error("Update Profile Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update profile."
        });
    }
};








const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required."
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (!user) {
            return res.status(200).json({
                success: true,
                message: "If an account exists, a password reset link will be sent."
            });
        }

        const resetToken = crypto.randomBytes(32).toString("hex");

        user.resetPasswordToken = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

        user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;

        await user.save();

        const resetURL = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

        try {
            await transporter.sendMail({
                from: `"KrishiMitra" <${process.env.EMAIL_USER}>`,
                to: user.email,
                subject: "KrishiMitra Password Reset",
                html: `
                    <div style="font-family:Arial,sans-serif;padding:20px">
                        <h2 style="color:#1B4332">Password Reset Request</h2>
                        <p>Hello ${user.fullName},</p>
                        <p>Click the button below to reset your password.</p>
                        <a href="${resetURL}"
                           style="background:#1B4332;color:white;padding:12px 20px;text-decoration:none;border-radius:8px;display:inline-block">
                            Reset Password
                        </a>
                        <p>This link expires in 15 minutes.</p>
                        <p>If you did not request this, ignore this email.</p>
                        <p>Team KrishiMitra</p>
                    </div>
                `
            });
        } catch (emailError) {
            user.resetPasswordToken = undefined;
            user.resetPasswordExpires = undefined;
            await user.save();
            throw emailError;
        }

        return res.status(200).json({
            success: true,
            message: "If an account exists, a password reset link will be sent."
        });

    } catch (error) {
        console.error("Forgot Password Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to process password reset request."
        });
    }
};


const resetPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { password, confirmPassword } = req.body;

        if (!password || !confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Both password fields are required."
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters."
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Passwords do not match."
            });
        }

        const hashedToken = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        const user = await User.findOne({
            resetPasswordToken: hashedToken,
            resetPasswordExpires: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Reset link is invalid or has expired."
            });
        }

        user.password = password;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpires = undefined;

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Password reset successful. Please log in."
        });

    } catch (error) {
        console.error("Reset Password Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to reset password."
        });
    }
};


module.exports = {
    registerUser,
    loginUser,
    getCurrentUser,
    changePassword,
    forgotPassword,
    resetPassword,
    updateProfile
};