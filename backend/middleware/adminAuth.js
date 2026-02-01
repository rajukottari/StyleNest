import jwt from 'jsonwebtoken';

const adminAuth = (req, res, next) => {
    try {
        const { token } = req.headers;
        if (!token) {
            return res.json({ success: false, message: "Not Authorized For login, retry3" });
        }
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);

        // Compare decoded string directly
        if (token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASS) {
            return res.json({ success: false, message: "Not Authorized For login, retry1" });
        }
        next();
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

export default adminAuth;