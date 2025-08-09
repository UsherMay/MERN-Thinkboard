import React from 'react'
import {Route, Router, Routes} from "react-router";
import HomePage from "./pages/HomePage.jsx";
import CreatePage from "./pages/CreatePage.jsx";
import NoteDetailPage from "./pages/NoteDetailPage.jsx";

function App() {
    return (
        <div>
            <button className="btn btn-primary">Click Me</button>
            <Routes>
                <Route path="/" element={<HomePage/>} />
                <Route path="/create" element={<CreatePage/>} />
                <Route path="/note/:id" element={<NoteDetailPage/>} />
            </Routes>
        </div>
    )
}

export default App
