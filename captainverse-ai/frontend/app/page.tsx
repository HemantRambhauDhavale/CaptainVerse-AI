"use client";

import { useState } from "react";

export default function Home() {
  const [response, setResponse] = useState("");

  const getStrategy = async () => {
    try {
      const res = await fetch("http://localhost:5000/strategy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          score: "145/4",
          over: "16.2",
          pitch: "turning",
          batsman: "left-handed aggressive batter",
          bowlerAvailable: "Bumrah",
          venue: "Wankhede",
          dew: "high",
        }),
      });

      const data = await res.json();

      setResponse(data.response);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-10">
      <h1 className="text-5xl font-bold mb-8">
        🏏 CaptainVerse AI
      </h1>

      <button
        onClick={getStrategy}
        className="bg-blue-600 px-6 py-3 rounded-xl text-xl hover:bg-blue-700"
      >
        Generate IPL Strategy
      </button>

      <div className="mt-10 max-w-3xl whitespace-pre-wrap bg-gray-900 p-6 rounded-xl">
        {response}
      </div>
    </div>
  );
}