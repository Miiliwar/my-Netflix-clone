import React, { useState, useEffect } from "react";
import styles from "./DisplyRow.module.css";
import SlideShow from "../SlideShow/SlideShow";
import { movieInstance } from "../../Utility/movieinstanc";
import requests from "../../Utility/requestURL";

function DisplyRow() {
  const [movies, setMovies] = useState({
    trending: [],
    netflixOriginals: [],
    topRated: [],
    action: [],
    comedy: [],
    horror: [],
    romance: [],
    documentaries: [],
  });

  const fetchMovies = async () => {
    try {
      const [
        trendingRes,
        netflixRes,
        topRatedRes,
        actionRes,
        comedyRes,
        horrorRes,
        romanceRes,
        docRes,
      ] = await Promise.all([
        movieInstance.get(requests.fetchTrending),
        movieInstance.get(requests.fetchNetflixOriginals),
        movieInstance.get(requests.fetchTopRatedMovies),
        movieInstance.get(requests.fetchActionMovies),
        movieInstance.get(requests.fetchComedyMovies),
        movieInstance.get(requests.fetchHorrorMovies),
        movieInstance.get(requests.fetchRomanceMovies),
        movieInstance.get(requests.fetchDocumentaries),
      ]);

      setMovies({
        trending: Array.isArray(trendingRes.data?.results) ? trendingRes.data.results : [],
        netflixOriginals: Array.isArray(netflixRes.data?.results) ? netflixRes.data.results : [],
        topRated: Array.isArray(topRatedRes.data?.results) ? topRatedRes.data.results : [],
        action: Array.isArray(actionRes.data?.results) ? actionRes.data.results : [],
        comedy: Array.isArray(comedyRes.data?.results) ? comedyRes.data.results : [],
        horror: Array.isArray(horrorRes.data?.results) ? horrorRes.data.results : [],
        romance: Array.isArray(romanceRes.data?.results) ? romanceRes.data.results : [],
        documentaries: Array.isArray(docRes.data?.results) ? docRes.data.results : [],
      });
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  // useEffect to run fetchMovies once when the component mounts
  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <div className={styles.mainWrapper}>
      {/* 
        Pass the specific arrays to each SlideShow.
        I updated the titles to match the data you are fetching!
      */}
      <SlideShow titel="Trending Now" movies={movies.trending} />
      <SlideShow titel="Netflix Originals" movies={movies.netflixOriginals} />
      <SlideShow titel="Top Rated" movies={movies.topRated} />
      <SlideShow titel="Action Movies" movies={movies.action} />
      <SlideShow titel="Comedy Movies" movies={movies.comedy} />
      <SlideShow titel="Horror Movies" movies={movies.horror} />
      <SlideShow titel="Romance Movies" movies={movies.romance} />
      <SlideShow titel="Documentaries" movies={movies.documentaries} />
    </div>
  );
}

export default DisplyRow;
