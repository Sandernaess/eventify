import React from "react"; 

function Feature(props) {
    return (
        <article class="feature">
            <div class="feature-img">
                <img src={props.img}></img>
            </div>
            <h3>{props.title}</h3>
            <p>{props.text}</p>
        </article>
    ); 
}

export default Feature; 