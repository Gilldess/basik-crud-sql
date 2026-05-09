const Users = require("../models/Users");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");

const register = async (req, res) => {
    try {
        const { fullname, username, email, password } = req.body;
        const salt = await bcrypt.genSalt(10);
        const hasPassword = await bcrypt.hash(password, salt);

        const vToken = uuidv4();
        const newUser = await Users.create({
            fullname,
            username,
            email,
            password: hasPassword,
            verification_token: vToken
        });
        res.status(201).json({
            message: "Data berhasil ditambahkan",
            data: {id: newUser.id_user, email: newUser.email}
        })
    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Server lagi bermasalah",
            suscess: false
        })
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await Users.findOne({ where: { email: email } });
        if (!user) return res.status(404).json({
            message: "User tidak ditemukan"
        })
        if (!user.is_verified) return res.status(401).json({
            message: "User belum terverifikasi"
        })
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({
            message: "Password salah"
        })
        const token = jwt.sign(
            {id: user.id_user, email: user.email},
            process.env.JWT_SECRET,
            {expiresIn: "1d"}
        )
        res.status(200).json({
            message: "Login berhasil",
            token: token
        })

    } catch (error) {
        console.log(error.message);
        res.status(500).json({
            message: "Server lagi bermasalah",
            suscess: false
        })
    }
}

module.exports = {
    register,
    login
}