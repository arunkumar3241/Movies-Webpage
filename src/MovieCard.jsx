import React from "react";
import "./MovieCard.css";
import movieImg from "./assets/Avengers.jpg";

function MovieCard() {
  return (
    <div className="card">
      <img src={movieImg} alt="Movie Poster" className="card-img" />

      <h3 className="card-title">Avengers Endgame</h3>

      <p className="card-rating">⭐ 8.7 / 10</p>

      <p className="card-desc">
        Avengers: Endgame is the epic conclusion to Marvel's Infinity Saga, where the surviving Avengers, shattered after Thanos' snap wiped out half the universe, reunite to undo his devastating actions, embarking on a risky time heist to gather the Infinity Stones and bring everyone back, culminating in a massive battle and ultimate sacrifices for friendship, teamwork, and restoring reality.
      </p>
    </div>
    
    
  );
}

export default MovieCard;
