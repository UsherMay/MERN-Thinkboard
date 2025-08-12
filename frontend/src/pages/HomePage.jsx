import React, {useEffect, useState} from 'react'
import NavBar from "../components/NavBar.jsx";
import RateLimitedUi from "../components/RateLimitedUi.jsx";
import axios from "axios";
import toast from "react-hot-toast";
import Loading from "daisyui/components/loading/index.js";
import NoteCard from "../components/NoteCard.jsx";
import api from "../../lib/axios.js";
import NotesNotFound from "../components/NotesNotFound.jsx";

function HomePage() {
    const [isRateLimited, setIsRateLimited] = useState(false);
    const [notes, setNotes] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try{
                const res = await api.get("/notes");
                // const data = await res.json();
                // console.log(res.data);
                setNotes(res.data);
                setIsRateLimited(false);
            }
            catch(err){
                console.log(err);
                if(err.response.status === 429){
                    setIsRateLimited(true);
                }
                else{
                    toast.error(err.message)
                    // throw err;
                }
            }
            finally {
                setIsLoading(false);
            }
        };

        fetchData();
    },[])

    return (
        <div className="min-h-screen">
            <NavBar />
            {isRateLimited && <RateLimitedUi/>}

            {notes.length === 0 && !isRateLimited && (<NotesNotFound />)}

            <div className="max-w-7xl mx-auto p-4 mt-6">
                {isLoading && <div className="text-center text-primary p-10">Loading...</div>}
                {notes.length > 0 && !isRateLimited && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {notes.map((note) => (
                            // <div key={i}>
                            //     {note.title} | {note.content}
                            // </div>
                            <NoteCard key={note._id} note={note} setNotes={setNotes} />
                        ))}

                    </div>
                )}
            </div>
        </div>
    )
}

export default HomePage
