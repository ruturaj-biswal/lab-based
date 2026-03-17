import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/home.css";

function Home() {

    const navigate = useNavigate();

    return ( <
        div className = "home-container" >

        { /* 🎥 VIDEO BACKGROUND */ } <
        video autoPlay loop muted className = "home-video" >
        <
        source src = "/video/home.mp4"
        type = "video/mp4" / >
        <
        /video>

        { /* DARK OVERLAY */ } <
        div className = "overlay" > < /div>

        { /* CONTENT */ } <
        div className = "content-wrapper" >

        { /* TITLE */ } <
        h1 className = "home-title" >
        <
        span className = "gradient-text" > 🌾Crop Disease < /span> <
        br / >
        Early Warning System <
        /h1>

        <
        p className = "home-subtitle" >
        Smart Farming | Early Detection | Better Yield <
        /p>

        { /* FEATURES */ } <
        div className = "feature-grid" >

        { /* DASHBOARD */ } <
        div className = "feature-card"
        onClick = {
            () => navigate("/dashboard") } >
        <
        div className = "card-content" >
        <
        h2 > 📊Farmer Dashboard < /h2> <
        p > Upload data & view prediction results < /p>

        <
        ul >
        <
        li > ✔Upload Image < /li> <
        li > ✔Risk Level < /li> <
        li > ✔Solution < /li> <
        /ul> <
        /div>

        <
        div className = "tag full" > DASHBOARD < /div> <
        span className = "btn" > Open→ < /span> <
        /div>

        { /* PREDICT */ } <
        div className = "feature-card"
        onClick = {
            () => navigate("/predict") } >
        <
        div className = "card-content" >
        <
        h2 > 🌿Leaf Detection < /h2> <
        p > Detect disease from leaf image < /p>

        <
        ul >
        <
        li > ✔Disease Name < /li> <
        li > ✔Confidence < /li> <
        li > ✔Risk < /li> <
        /ul> <
        /div>

        <
        div className = "tag ml" > ML < /div> <
        span className = "btn" > Open→ < /span> <
        /div>

        { /* MULTIMODAL */ } <
        div className = "feature-card"
        onClick = {
            () => navigate("/multimodal") } >
        <
        div className = "card-content" >
        <
        h2 > 🌦Multimodal < /h2> <
        p > Weather + Soil + Image < /p>

        <
        ul >
        <
        li > ✔Temp < /li> <
        li > ✔Humidity < /li> <
        li > ✔Soil < /li> <
        /ul> <
        /div>

        <
        div className = "tag ai" > AI < /div> <
        span className = "btn" > Open→ < /span> <
        /div>

        { /* EXPLAIN */ } <
        div className = "feature-card"
        onClick = {
            () => navigate("/explain") } >
        <
        div className = "card-content" >
        <
        h2 > 🧠Explain AI < /h2> <
        p > Understand prediction < /p>

        <
        ul >
        <
        li > ✔Factors < /li> <
        li > ✔Analysis < /li> <
        li > ✔Reason < /li> <
        /ul> <
        /div>

        <
        div className = "tag advanced" > XAI < /div> <
        span className = "btn" > Open→ < /span> <
        /div>

        { /* HISTORY */ } <
        div className = "feature-card"
        onClick = {
            () => navigate("/history") } >
        <
        div className = "card-content" >
        <
        h2 > 📁History < /h2> <
        p > View past predictions < /p>

        <
        ul >
        <
        li > ✔Stored Data < /li> <
        li > ✔Reports < /li> <
        li > ✔Trends < /li> <
        /ul> <
        /div>

        <
        div className = "tag db" > DB < /div> <
        span className = "btn" > Open→ < /span> <
        /div>

        <
        /div>

        <
        /div>

        <
        /div>
    );
}

export default Home;