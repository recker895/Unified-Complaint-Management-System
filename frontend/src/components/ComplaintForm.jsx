import React, { useState } from "react";

function ComplaintForm() {

    const [text, setText] = useState("");
    const [result, setResult] = useState(null);

    const handleSubmit = async () => {

        if (!text.trim()) {
            alert("Please enter complaint");
            return;
        }

        try {

            const response = await fetch(
                "http://127.0.0.1:8000/complaint",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        text: text,
                    }),
                }
            );

            const data = await response.json();

            console.log("SUBMIT RESULT:", data);

            setResult(data);

            setText("");

        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div>

            <h2>Submit Complaint</h2>

            <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows="4"
                cols="40"
            />

            <br />

            <button onClick={handleSubmit}>
                Submit
            </button>

            {/* CURRENT RESULT */}

            {result && (
                <div style={{ marginTop: "20px" }}>

                    <h2>Latest AI Result</h2>

                    <p>
                        <b>Complaint:</b> {result.text}
                    </p>

                    <p>
                        <b>Category:</b> {result.category}
                    </p>

                    <p>
                        <b>Urgency:</b> {result.urgency}
                    </p>

                    <p>
                        <b>Location:</b> {result.location}
                    </p>

                    <p>
                        <b>Issue:</b> {result.issue}
                    </p>

                    <p>
                        <b>Suggested Action:</b> {result.suggested_action}
                    </p>

                </div>
            )}

        </div>
    );
}

export default ComplaintForm;