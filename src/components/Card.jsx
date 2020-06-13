import React from "react"; 
import '../style/card.css';
import hearthImg from '../img/heart.svg'; 
import locationImg from '../img/marker.svg';
import timeImg from '../img/clock-regular.svg';  

function Card(props) {
    return (
        <article class="card">
            <img src={props.img}></img>
            <h2>{props.title}</h2>
            <div class="card-info">
                <p><img class="icon" src={locationImg}></img> {props.location}</p>
                <p><img class="icon" src={timeImg}></img> {props.time}</p>
            </div>
            <p class="card-desc">{props.desc}</p>
            <div class="card-info">
                <button>Check out</button>
                <p><img class="icon" src={hearthImg}></img>{props.participants}</p>
            </div>
        </article>
    ); 
}

export default Card; 