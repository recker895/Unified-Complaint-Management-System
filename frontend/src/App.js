import React, { useState } from "react";

function App() {

  const [query, setQuery] = useState("");

  const [results, setResults] = useState([]);

  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const handleSearch = async () => {

    if (!query.trim()) return;

    try {

      const response = await fetch("http://127.0.0.1:8000/complaint", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          text: query,
        }),
      });

      const data = await response.json();

      console.log("BACKEND RESPONSE:", data);

      setResults([data]);

    } catch (error) {

      console.error("ERROR:", error);

    }

  };

  return (

    <div className="min-h-screen bg-[#f5f7fb] flex">

      {/* SIDEBAR */}

      <div className="w-[240px] bg-white border-r min-h-screen px-5 py-5 flex flex-col justify-between">

        <div>

          <div className="mb-10">

            <h1 className="text-4xl font-extrabold bg-gradient-to-r from-pink-500 to-blue-600 bg-clip-text text-transparent">
              Complaint Box
            </h1>

            <p className="text-gray-500 text-sm mt-1">
              Your Voice, Our Action
            </p>

          </div>

          <div className="space-y-3">

            <div className="px-4 py-3 rounded-xl hover:bg-gray-100 cursor-pointer font-medium">
              Dashboard
            </div>

            <div className="px-4 py-3 rounded-xl hover:bg-gray-100 cursor-pointer font-medium">
              New Complaint
            </div>

            <div className="px-4 py-3 rounded-xl bg-pink-100 text-pink-600 font-semibold">
              Search / Query
            </div>

            <div className="px-4 py-3 rounded-xl hover:bg-gray-100 cursor-pointer font-medium">
              My Complaints
            </div>

            <div className="px-4 py-3 rounded-xl hover:bg-gray-100 cursor-pointer font-medium">
              All Complaints
            </div>

            <div className="px-4 py-3 rounded-xl hover:bg-gray-100 cursor-pointer font-medium">
              Analytics
            </div>

            <div className="px-4 py-3 rounded-xl hover:bg-gray-100 cursor-pointer font-medium">
              Notifications
            </div>

            <div className="px-4 py-3 rounded-xl hover:bg-gray-100 cursor-pointer font-medium">
              Knowledge Base
            </div>

            <div className="px-4 py-3 rounded-xl hover:bg-gray-100 cursor-pointer font-medium">
              Settings
            </div>

          </div>

        </div>

      </div>

      {/* MAIN */}

      <div className="flex-1 p-8">

        {/* TOP BAR */}

        <div className="flex justify-between items-start">

          <div>

            <h1 className="text-5xl font-bold text-gray-800">
              Smart Complaint Search
            </h1>

            <p className="text-gray-500 mt-2 text-lg">
              Type your complaint and get AI analysis instantly
            </p>

          </div>

          <div className="flex items-center gap-4">

            <div className="flex items-center gap-3 bg-white rounded-2xl px-5 py-3 shadow-sm border">

              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-blue-500 flex items-center justify-center text-white font-bold text-xl">
                S
              </div>

              <div>

                <p className="font-semibold text-lg">
                  Sahil Utkarsh
                </p>

                <p className="text-sm text-gray-500">
                  AI Researcher
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* SEARCH BOX */}

        <div className="bg-white rounded-3xl p-8 mt-8 shadow-sm border">

          <div className="flex gap-4">

            <input
              type="text"

              value={query}

              onChange={(e) => setQuery(e.target.value)}

              placeholder="Describe your complaint..."

              className="flex-1 border rounded-2xl px-6 py-5 text-lg outline-none focus:ring-2 focus:ring-blue-400"
            />

            <button
              onClick={handleSearch}

              className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-2xl font-semibold text-lg transition-all"
            >
              Search
            </button>

          </div>

          <div className="flex flex-wrap gap-4 mt-8">

            <button className="px-6 py-3 rounded-full border text-blue-600 border-blue-300 hover:bg-blue-50">
              My Open Complaints
            </button>

            <button className="px-6 py-3 rounded-full border text-blue-600 border-blue-300 hover:bg-blue-50">
              Complaints in Progress
            </button>

            <button className="px-6 py-3 rounded-full border text-blue-600 border-blue-300 hover:bg-blue-50">
              Resolved Complaints
            </button>

            <button className="px-6 py-3 rounded-full border text-blue-600 border-blue-300 hover:bg-blue-50">
              Complaints by Department
            </button>

          </div>

        </div>

        {/* RESULTS */}

        <div className="bg-white rounded-3xl p-8 mt-8 shadow-sm border">

          <div className="flex justify-between items-center">

            <div>

              <h2 className="text-4xl font-bold text-gray-800">
                Query Results
              </h2>

              <p className="text-gray-500 mt-2 text-lg">
                {results.length} result(s) found
              </p>

            </div>

          </div>

          <div className="mt-8 space-y-6">

            {results.length === 0 ? (

              <div className="text-gray-400 text-lg">
                No complaints searched yet
              </div>

            ) : (

              results.map((item) => (

                <div
                  key={item.id}

                  className="border rounded-3xl p-8 hover:shadow-md transition-all"
                >

                  <div className="flex justify-between">

                    <div className="flex gap-10 flex-wrap">

                      <div>

                        <p className="text-gray-400 text-sm">
                          Complaint ID
                        </p>

                        <p className="font-bold">
                          {item.id}
                        </p>

                      </div>

                      <div>

                        <p className="text-gray-400 text-sm">
                          Category
                        </p>

                        <p className="font-bold">
                          {item.category}
                        </p>

                      </div>

                      <div>

                        <p className="text-gray-400 text-sm">
                          Status
                        </p>

                        <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
                          In Progress
                        </span>

                      </div>

                      <div>

                        <p className="text-gray-400 text-sm">
                          Priority
                        </p>

                        <p className="font-bold text-red-500">
                          {item.urgency}
                        </p>

                      </div>

                    </div>

                    <button
                      onClick={() => setSelectedComplaint(item)}

                      className="border border-blue-300 text-blue-600 px-6 py-3 rounded-2xl hover:bg-blue-50"
                    >
                      View Details
                    </button>

                  </div>

                  <div className="mt-6">

                    <h3 className="text-4xl font-bold text-gray-800">
                      {item.issue}
                    </h3>

                    <p className="text-gray-500 mt-4 text-lg">
                      Location: {item.location}
                    </p>

                    <p className="text-gray-500 mt-2 text-lg">
                      Last updated: Just Now
                    </p>

                    <p className="mt-6 text-xl">
                      <span className="font-bold">
                        Suggested Action:
                      </span>{" "}

                      {item.suggested_action}
                    </p>

                  </div>

                </div>

              ))

            )}

          </div>

        </div>

      </div>

      {/* MODAL */}

      {selectedComplaint && (

        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">

          <div className="bg-white rounded-3xl p-10 w-[700px] relative shadow-2xl">

            <button
              onClick={() => setSelectedComplaint(null)}

              className="absolute top-5 right-5 text-3xl text-gray-500 hover:text-black"
            >
              ×
            </button>

            <h2 className="text-5xl font-bold mb-8">
              Complaint Details
            </h2>

            <div className="space-y-6 text-xl">

              <div>
                <span className="font-bold">
                  Complaint ID:
                </span>{" "}

                {selectedComplaint.id}
              </div>

              <div>
                <span className="font-bold">
                  Original Complaint:
                </span>{" "}

                {selectedComplaint.text}
              </div>

              <div>
                <span className="font-bold">
                  Category:
                </span>{" "}

                {selectedComplaint.category}
              </div>

              <div>
                <span className="font-bold">
                  Urgency:
                </span>{" "}

                {selectedComplaint.urgency}
              </div>

              <div>
                <span className="font-bold">
                  Location:
                </span>{" "}

                {selectedComplaint.location}
              </div>

              <div>
                <span className="font-bold">
                  Issue:
                </span>{" "}

                {selectedComplaint.issue}
              </div>

              <div>
                <span className="font-bold">
                  Suggested Action:
                </span>{" "}

                {selectedComplaint.suggested_action}
              </div>

            </div>

          </div>

        </div>

      )}

    </div>

  );

}

export default App;