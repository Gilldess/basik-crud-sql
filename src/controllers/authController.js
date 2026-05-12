const Users = require("../models/Users");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");
const nodemailer = require("nodemailer");
const db = require("../config/db");
require("dotenv").config();

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user: process.env.EMAIL,
        pass: process.env.PASSWORD
    },
    tls: {
        rejectUnauthorized: false
    }
})

const register = async (req, res) => {
    const t = await db.transaction();
    try {
        const { fullname, username, email, password } = req.body;

        const userExists = await Users.findOne({ where: { email } });
        if (userExists) {
            await t.rollback();
            return res.status(400).json({ message: "Email sudah digunakan" });   
        }
        const salt = await bcrypt.genSalt(10);
        const hasPassword = await bcrypt.hash(password, salt);
        const vToken = uuidv4();
        const newUser = await Users.create({
            fullname,
            username,
            email,
            password: hasPassword,
            role:'user',
            verification_token: vToken,
            is_verified: false
        }, { transaction: t });
        const url = `http://localhost:4000/verify?token=${vToken}`;
        await transporter.sendMail({
            from: '"EduCourse Support" <no-reply@educourse.com>',
            to: email,
            subject: "Verifikasi Akun EduCourse",
            html: `<h3>Halo ${fullname}!</h3>
                   <p>Terima kasih telah mendaftar. Klik link di bawah untuk verifikasi akun:</p>
                   <a href="${url}" style="background-color: #4CAF50; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Verifikasi Sekarang</a>`
        });

        await t.commit();
        res.status(201).json({
            message: "Data berhasil ditambahkan",
            data: {id: newUser.id_user, email: newUser.email}
        })
    } catch (error) {
        if (t) await t.rollback();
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
            {id: user.id_user, email: user.email, role: user.role},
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

const verifyEmail = async (req, res) => {
    try {
        const { token } = req.query;

        const user = await Users.findOne({ where: { verification_token: token } });
        if (!user) return res.status(400).json({ message: "Token tidak valid atau kadaluwarsa" });

        await user.update({
            is_verified: true,
            verification_token: null
        });

        res.send("<h1>Verifikasi Berhasil!</h1><p>Akun kamu sudah aktif, silakan login kembali.</p>");
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = {
    register,
    login,
    verifyEmail
}