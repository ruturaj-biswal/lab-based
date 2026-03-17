import React, { useState, useEffect } from "react"
import axios from "axios"
import "../styles/dashboard.css"
import { jsPDF } from "jspdf"

function Dashboard() {

    const [image, setImage] = useState(null)
    const [preview, setPreview] = useState(null)
    const [temperature, setTemperature] = useState("")
    const [humidity, setHumidity] = useState("")
    const [result, setResult] = useState(null)
    const [history, setHistory] = useState([])
    const [loading, setLoading] = useState(false)

    const username = localStorage.getItem("username")

    // IMAGE PREVIEW
    const handleImage = (file) => {
        if (!file) return
        setImage(file)
        setPreview(URL.createObjectURL(file))
    }

    // PREDICT
    const handleSubmit = async() => {

        if (!image) {
            alert("Please upload image")
            return
        }

        try {
            setLoading(true)

            const formData = new FormData()
            formData.append("image", image)
            formData.append("temperature", temperature)
            formData.append("humidity", humidity)
            formData.append("username", username)

            const res = await axios.post(
                "http://127.0.0.1:5000/predict",
                formData
            )

            setResult(res.data)
            fetchHistory()

        } catch (err) {
            console.error(err)
            alert("Server error")
        }

        setLoading(false)
    }

    // HISTORY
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
        if (username) fetchHistory()
    }, [username])

    // PDF
    const downloadReport = () => {
        if (!result) return alert("No result")

        const doc = new jsPDF()

        doc.text("Crop Disease Report", 20, 20)
        doc.text(`Disease: ${result.disease}`, 20, 40)
        doc.text(`Risk: ${result.risk}`, 20, 50)
        doc.text(`Solution: ${result.solution}`, 20, 60)

        doc.save("report.pdf")
    }

    return ( <
        div className = "dashboard" >

        { /* 🎥 VIDEO BACKGROUND */ } <
        video autoPlay loop muted className = "video-bg" >
        <
        source src = "/video/home.mp4"
        type = "video/mp4" / >
        <
        /video>

        { /* DARK OVERLAY */ } <
        div className = "overlay" > < /div>

        <
        div className = "content" >

        <
        h1 > 🌾Farmer Dashboard < /h1>

        { /* FORM */ } <
        div className = "form" >

        <
        input type = "file"
        onChange = {
            (e) => handleImage(e.target.files[0]) }
        />

        { preview && < img src = { preview }
            className = "preview" / > }

        <
        input placeholder = "Temperature"
        onChange = {
            (e) => setTemperature(e.target.value) }
        />

        <
        input placeholder = "Humidity"
        onChange = {
            (e) => setHumidity(e.target.value) }
        />

        <
        button onClick = { handleSubmit } > { loading ? "Processing..." : "Predict" } <
        /button>

        <
        /div>

        { /* RESULT */ } {
            result && ( <
                div className = "result" >
                <
                h2 > Result < /h2> <
                p > Disease: { result.disease } < /p> <
                p > Risk: { result.risk } < /p> <
                p > Solution: { result.solution } < /p>

                <
                button onClick = { downloadReport } >
                Download PDF <
                /button> <
                /div>
            )
        }

        { /* HISTORY */ } <
        div className = "history" >
        <
        h2 > History < /h2>

        {
            history.length === 0 && < p > No history yet < /p>}

            {
                history.map((item, i) => ( <
                    div key = { i }
                    className = "card" >
                    <
                    p > { item.disease } - { item.risk } < /p> <
                    /div>
                ))
            }

            <
            /div>

            <
            /div>

            <
            /div>
        )
    }

    export default Dashboard