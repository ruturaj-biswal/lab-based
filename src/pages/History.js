import React, { useEffect, useState } from "react"
import axios from "axios"
import "../styles/history.css"

function History() {

    const [history, setHistory] = useState([])
    const username = localStorage.getItem("username")

    // FETCH DATA
    const fetchHistory = async() => {
        try {
            const res = await axios.get(
                `http://127.0.0.1:5000/history/${username}`
            )
            setHistory(res.data)
        } catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        fetchHistory()
    }, [])

    // 🔥 TREND ANALYSIS
    const high = history.filter(h => h.risk === "HIGH").length
    const medium = history.filter(h => h.risk === "MEDIUM").length
    const low = history.filter(h => h.risk === "LOW").length

    return ( <
        div className = "history-page" >

        <
        h1 > 📁History & Reports < /h1>

        { /* TREND */ } <
        div className = "trend-box" >
        <
        h2 > 📊Disease Trends < /h2>

        <
        div className = "trend-cards" >
        <
        div className = "trend high" > 🔴High: { high } < /div> <
        div className = "trend medium" > 🟠Medium: { medium } < /div> <
        div className = "trend low" > 🟢Low: { low } < /div> <
        /div> <
        /div>

        { /* HISTORY LIST */ } <
        div className = "history-container" >

        {
            history.length === 0 && < p > No data available < /p>}

            {
                history.map((item, i) => ( <
                    div key = { i }
                    className = "history-card" >

                    <
                    div className = "row" >
                    <
                    span > 📅{ item.date } < /span> <
                    span className = { `risk ${item.risk.toLowerCase()}` } > { item.risk } <
                    /span> <
                    /div>

                    <
                    div className = "row" >
                    <
                    span > 🌾Crop: < /span> <
                    span > { item.crop } < /span> <
                    /div>

                    <
                    div className = "row" >
                    <
                    span > 🦠Disease: < /span> <
                    span > { item.disease } < /span> <
                    /div>

                    <
                    /div>
                ))
            }

            <
            /div>

            <
            /div>
        )
    }

    export default History