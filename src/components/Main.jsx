import React from "react"; 
import '../style/main.css';
import Feature from "./Feature"; 
import userImg from '../img/user.svg'; 
import calendarImg from '../img/calendar.svg'; 
import discoverImg from '../img/comment.svg'; 

function Main() {
    return (
        <main>
            <section class="about">
                <h2>Why choose Eventify?</h2>
                <p>With Eventify you can create your own events and see other events in your area for free. Take part in events in a new way.</p>
            </section>

            <section class="Features">
                <Feature 
                    img={calendarImg}
                    title="Find Events"
                    text="Create, find and explore events in your local area or wherever you prefer."
                    
                />
                 <Feature 
                    img={userImg}
                    title="User Profile"
                    text="Edit your own profile page that other users can interact with."
                />
                 <Feature 
                    img={discoverImg}
                    title="Find friends"
                    text="Find friends or add your existing ones."
                />
            </section>         
        </main>

    ); 
}

export default Main; 