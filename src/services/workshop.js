const API_URL =
  "https://techsnap.in/events/feed.json?topic=workshops";

export const getWorkshops = async () => {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch workshops");
    }

    const result = await response.json();

    // Extract events from API response
    const events = Array.isArray(result)
      ? result
      : result.events || result.data || result.items || [];

    // Convert API data into frontend format
    const workshops = events.map((event, index) => ({
      id: event.id || event.url || index,

      title: event.title || "Untitled Workshop",

      organizer:
        event.organiser || event.organizer || "Organizer not available",

      date: event.start_date || null,

      endDate: event.end_date || null,

      time: event.start_time_ist || null,

      mode: event.mode || "Not specified",

      city: event.city || null,

      venue: event.venue || null,

      // Keep category and topics separate
      category: "Workshop",

      topics: Array.isArray(event.topics)
        ? event.topics
        : [],

      isFree: event.free ?? null,

      registerUrl: event.register_url || event.url || null,

      eventUrl: event.url || null,
    }));

    return {
      workshops,
      attribution: result.attribution || null,
    };

  } catch (error) {
    console.error("Workshop API Error:", error);
    throw error;
  }
};
