import { useState, useEffect } from "react";

function App() {
    const [message, setMessage] = useState("Connecting...");

    useEffect(() => {
        const fetchMessage = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5000/"
                );

                if (!response.ok) {
                    throw new Error("Request failed");
                }

                const data = await response.json();

                setMessage(data.message);

            } catch (error) {
                setMessage("Backend connection failed");
                console.error(error);
            }
        };

        fetchMessage();
    }, []);

    return (
        <div>
            <h1>Welcome to CodeMentor AI</h1>
            <p>{message}</p>
        </div>
    );
}

export default App;