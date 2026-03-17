import React, { useState } from "react"
import axios from "axios"
import { useNavigate, Link } from "react-router-dom"
import VideoBackground from "../components/VideoBackground"
import "../styles/auth.css"

function Login() {

    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)

    const handleLogin = async() => {

        setLoading(true)

        try {

            const res = await axios.post("http://127.0.0.1:5000/login", {
                email,
                password
            })

            localStorage.setItem("username", res.data.username)

            navigate("/home")

        } catch {
            alert("Invalid login")
        }

        setLoading(false)
    }

    return (

        <
        div className = "auth-container" >

        { /* 🎥 VIDEO BACKGROUND */ } <
        VideoBackground / >

        { /* 🌑 DARK OVERLAY */ } <
        div className = "overlay" > < /div>

        { /* ✨ GLOW EFFECT */ } <
        div className = "glow glow1" > < /div> <
        div className = "glow glow2" > < /div>

        { /* 🧊 LOGIN CARD */ } <
        div className = "glass-card" >

        <
        h2 className = "card-title" > Welcome Back < /h2>

        <
        div className = "input-group" >

        <
        input type = "email"
        placeholder = "Email"
        className = "glass-input"
        onChange = {
            (e) => setEmail(e.target.value) }
        />

        <
        input type = "password"
        placeholder = "Password"
        className = "glass-input"
        onChange = {
            (e) => setPassword(e.target.value) }
        />

        <
        /div>

        <
        button className = "auth-btn"
        onClick = { handleLogin } > { loading ? "Loading..." : "Login" } <
        /button>

        <
        p className = "auth-footer" >
        Don 't have an account?{" "} <
        Link to = "/signup"
        className = "auth-link" > Signup < /Link> <
        /p>

        <
        /div>

        <
        /div>

    )

}

export default Login