import React from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"

import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Home from "./pages/Home"
import Dashboard from "./pages/Dashboard"

import Predict from "./pages/Predict"
import Multimodal from "./pages/Multimodal"
import Explain from "./pages/Explain"
import History from "./pages/History"

function App() {

    return ( <
        BrowserRouter >

        <
        Routes >

        <
        Route path = "/"
        element = { < Login / > }
        /> <
        Route path = "/signup"
        element = { < Signup / > }
        />

        { /* MAIN HOME */ } <
        Route path = "/home"
        element = { < Home / > }
        />

        { /* DASHBOARD */ } <
        Route path = "/dashboard"
        element = { < Dashboard / > }
        />

        { /* FEATURE PAGES */ } <
        Route path = "/predict"
        element = { < Predict / > }
        /> <
        Route path = "/multimodal"
        element = { < Multimodal / > }
        /> <
        Route path = "/explain"
        element = { < Explain / > }
        /> <
        Route path = "/history"
        element = { < History / > }
        />

        <
        /Routes>

        <
        /BrowserRouter>
    )
}

export default App