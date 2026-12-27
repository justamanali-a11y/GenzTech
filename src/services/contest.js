const API_URL = "https://codeforces.com/api/contest.list";

export async function getCodeforcesContests() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    console.log("Codeforces API Response:", data);

    if (data.status !== "OK") {
      throw new Error("Failed to fetch contests");
    }

    return data.result
      .filter((contest) => contest.phase === "BEFORE")
      .sort((a, b) => a.startTimeSeconds - b.startTimeSeconds);

  } catch (error) {
    console.error("Codeforces API Error:", error);
    return [];
  }
}