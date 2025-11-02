import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

 export  const HealthContext = createContext();

export const HealthProvider = ({ children }) => {
  const [tracks, setTracks] = useState([]);

  useEffect(() => {
    const fetchTracks = async () => {
      try {
        const response = await axios.get("http://localhost:5000/tracks");
        const sortedTracks = response.data.sort(
          (a, b) => new Date(b.date) - new Date(a.date)
        );
        setTracks(sortedTracks);
      } catch (error) {
        console.error("Error fetching tracks:", error);
      }
    };

    fetchTracks();
  }, []);
  // ✅ Define addTrack
  const addTrack = (newTrack) => {
    setTracks((prev) => [...prev, newTrack]);
  };

  const updateTrack = async (id, newData) => {
    try {
      const response = await axios.put(
        'http://localhost:5000/tracks/${id}',
        newData
      );
      setTracks((prev) =>
        prev.map((track) => (track._id === id ? response.data : track))
      );
      return response.data;
    } catch (error) {
      console.error("Error updating track:", error);
    }
  };

   const getTracksForDate = (date) => {
    const selectedDate = new Date(date);
    return tracks.filter((track) => {
      const trackDate = new Date(track.date);
      return (
        trackDate.toISOString().split("T")[0] ===
        selectedDate.toISOString().split("T")[0]
      );
    });
  };

  return (
  <HealthContext.Provider value={{ tracks, setTracks, addTrack }}>
    {children}
  </HealthContext.Provider>
);
};