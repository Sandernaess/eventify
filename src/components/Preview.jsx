import React, { useState } from "react"; 
import exampleImg from "../img/road.jpg"; 
import exampleImg2 from "../img/cafe.jpg"; 
import exampleImg3 from "../img/beach.jpg"; 
import Card from "./Card"; 

function Preview() {
    const [search, setSearch] = useState(""); 

    function handleSearch(event) {
        let word = event.target.value; 
        if (word.length > 0) {
            word = "Searching for '" + event.target.value + "'"; 
        }
        setSearch(word); 
    }

    return (
        <section id="events" class="preview-events">
            <h2 class="event-header">Current popular events</h2>
            <Card
                img={exampleImg}
                title="Stargazing in the city"
                desc="We meet up in Oslo to watch the stars."
                time="14.06.2020"
                location="Oslo, Norway"
                participants="102"
            />

            <Card
                img={exampleImg2}
                title="Book meet up"
                desc="Bring your favorite book and a good taste in coffee."
                time="19.06.2020"
                location="London, England"
                participants="10"
            />

            <Card
                img={exampleImg3}
                title="Surfing lessons"
                desc="Want to learn how to surf? Free surf lessons for everyone!"
                time="20.06.2020"
                location="Bay Head, New Jersey"
                participants="22"
            />

            {/*<TextField size='medium' placeholder="event name" label="Search"  onChange={handleSearch}/>
            <h2>{search}</h2> */}
        </section>
    ); 
}

export default Preview; 