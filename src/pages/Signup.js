import React, { useState } from "react"
import axios from "axios"
import { useNavigate, Link } from "react-router-dom"
import VideoBackground from "../components/VideoBackground"
import "../styles/auth.css"

function Signup() {

    const navigate = useNavigate()

    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)

    const handleSignup = async() => {

        setLoading(true)

        try {

            await axios.post("http://127.0.0.1:5000/signup", {
                username,
                email,
                password
            })

            alert("Signup successful")
            navigate("/")

        } catch {
            alert("Signup failed")
        }

        setLoading(false)
    }

    return (

        <
        div className = "auth-container" >

        { /* 🎥 VIDEO */ } <
        VideoBackground / >

        { /* 🌑 OVERLAY */ } <
        div className = "overlay" > < /div>

        { /* ✨ GLOW */ } <
        div className = "glow glow1" > < /div> <
        div className = "glow glow2" > < /div>

        { /* 🧊 CARD */ } <
        div className = "glass-card" >

        <
        h2 className = "card-title" > Create Account < /h2>

        <
        div className = "input-group" >

        <
        input type = "text"
        placeholder = "Username"
        className = "glass-input"
        onChange = {
            (e) => setUsername(e.target.value) }
        />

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
        button className = "auth-btn auth-btn--signup"
        onClick = { handleSignup } >
        { loading ? "Creating..." : "Create Account" } <
        /button>

        <
        p className = "auth-footer" >
        Already have an account ? { " " } <
        Link to = "/"
        className = "auth-link" > Login < /Link> <
        /p>

        <
        /div>

        <
        /div>

    )

}

export default Signup