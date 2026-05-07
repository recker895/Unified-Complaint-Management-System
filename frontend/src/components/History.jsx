import React, { useEffect, useState } from "react";

function History() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetch("http://127.0.0.1:8000/complaints")
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Failed to fetch complaints");
                }
                return res.json();
            })
            .then((result) => {
                console.log("DATA:", result);
                setData(result);
                setLoading(false);
            })
            .catch((err) => {
                console.error("ERROR:", err);
                setLoading(false);
            });

    }, []);

    return (
        <div>
            <h2>Complaint History</h2>

            {loading ? (
                <p>Loading...</p>
            ) : data.length === 0 ? (
                <p>No complaints yet</p>
            ) : (
                data.map((item) => (
                    <div key={item.id}>
                        <p>
                            <b>{item.text}</b>
                        </p>

                        <p>
                            Category: {item.category}
                        </p>

                        <p>
                            Urgency: {item.urgency}
                        </p>

                        <p>
                            Location: {item.location}
                        </p>

                        <p>
                            Issue: {item.issue}
                        </p>

                        <p>
                            Suggested Action: {item.suggested_action}
                        </p>

                        <hr />
                    </div>
                ))
            )}
        </div>
    );
}

export default History;