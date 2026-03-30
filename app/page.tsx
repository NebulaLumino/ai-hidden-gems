"use client";
import { useState } from "react";

export default function HiddenGemsPage() {
  const [visited, setVisited] = useState("");
  const [style, setStyle] = useState("");
  const [interests, setInterests] = useState("");
  const [budget, setBudget] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are a travel destination expert specializing in off-the-beaten-path discoveries. Recommend lesser-known destinations similar to places the user has already visited.

- Countries/Regions Already Visited: ${visited}
- Travel Style: ${style}
- Interests: ${interests}
- Budget Level: ${budget}

Provide a comprehensive recommendation including:
1. Top 5 Hidden Gem Alternatives — Lesser-known destinations with similar appeal to what they've loved before, with country, region, and why it's special
2. Why These Are Different — How each recommendation offers a fresher, less touristy experience than popular alternatives
3. Best Time to Visit — Peak season, shoulder season, and why each destination is special in different months
4. Getting There — How to reach each destination (nearest major airport, routes, difficulty level)
5. Budget Estimate — Daily costs for budget/mid-range/luxury in each destination
6. Insider Tips — Local secrets, restaurants, neighborhoods, experiences that most tourists miss
7. Similarity Score — How each destination compares to their visited favorites
8. What Makes It Unique — The one thing this place has that no other destination offers

Format as clear markdown with headers and specific place names. Be concrete with recommendations.`,
        }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "An error occurred.");
    } catch {
      setOutput("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(150, 70%, 45%)" }}>
            Off-the-Beaten-Path Destination Recommender
          </h1>
          <p className="text-gray-400">Discover lesser-known destinations similar to places you already love</p>
        </div>

        <form onSubmit={handleGenerate} className="bg-gray-800 rounded-2xl p-6 space-y-4 shadow-xl mb-8">
          <div>
            <label className="block text-sm text-gray-300 mb-1">Countries / Regions You Have Already Visited</label>
            <input value={visited} onChange={e => setVisited(e.target.value)} required placeholder="e.g. Japan, Italy, Thailand, Peru" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-teal-400 transition" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Travel Style</label>
              <select value={style} onChange={e => setStyle(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-teal-400 transition">
                <option value="">Select style</option>
                <option value="Adventure & Outdoor">Adventure & Outdoor</option>
                <option value="Cultural & Historical">Cultural & Historical</option>
                <option value="Beach & Relaxation">Beach & Relaxation</option>
                <option value="Food & Culinary">Food & Culinary</option>
                <option value="Wildlife & Nature">Wildlife & Nature</option>
                <option value="Urban & Nightlife">Urban & Nightlife</option>
                <option value="Spiritual & Wellness">Spiritual & Wellness</option>
                <option value="Off-grid & Remote">Off-grid & Remote</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Budget Level</label>
              <select value={budget} onChange={e => setBudget(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-teal-400 transition">
                <option value="">Select budget</option>
                <option value="Budget (< $60/day)">Budget (&lt; $60/day)</option>
                <option value="Mid-range ($60-$150/day)">Mid-range ($60-$150/day)</option>
                <option value="Comfortable ($150-$300/day)">Comfortable ($150-$300/day)</option>
                <option value="Luxury (>$300/day)">Luxury (&gt;$300/day)</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1">Special Interests</label>
            <input value={interests} onChange={e => setInterests(e.target.value)} placeholder="e.g. UNESCO sites, wildlife, local markets, diving" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-teal-400 transition" />
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: "hsl(150, 70%, 45%)" }}>
            {loading ? "Finding Hidden Gems..." : "Discover Hidden Gems"}
          </button>
        </form>

        {output && (
          <div className="bg-gray-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-semibold mb-4" style={{ color: "hsl(150, 70%, 45%)" }}>Your Hidden Gem Recommendations</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}
      </div>
    </div>
  );
}
