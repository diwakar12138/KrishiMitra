
const validateRegister = (req, res, next) => {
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

    if (
        !fullName?.trim() ||
        !email?.trim() ||
        !password ||
        !phone ||
        !state?.trim() ||
        !district?.trim() ||
        !village?.trim() ||
        farmSize === undefined ||
        farmSize === null ||
        farmSize === "" ||
        !farmSizeUnit
    ) {
        return res.status(400).json({
            success: false,
            message: "All fields are required."
        });
    }

    const phoneRegex = /^[6-9]\d{9}$/;

    if (!phoneRegex.test(String(phone))) {
        return res.status(400).json({
            success: false,
            message: "Please enter a valid 10-digit Indian mobile number."
        });
    }

    if (password.length < 8) {
        return res.status(400).json({
            success: false,
            message: "Password must be at least 8 characters."
        });
    }

    if (!["Acre", "Hectare"].includes(farmSizeUnit)) {
        return res.status(400).json({
            success: false,
            message: "Farm size unit must be Acre or Hectare."
        });
    }

    if (!Number.isFinite(Number(farmSize)) || Number(farmSize) <= 0) {
        return res.status(400).json({
            success: false,
            message: "Please enter a valid farm size greater than zero."
        });
    }

    next();
};

module.exports = validateRegister;
