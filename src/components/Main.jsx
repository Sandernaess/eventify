import React from "react"; 
import '../style/main.css';
import Feature from "./Feature"; 
import CreateIcon from '@material-ui/icons/Create';

function Main() {
    return (
        <main>
            <section>
                <h2>Why choose Eventify?</h2>
                <p>With Eventify you can create your own events and see other events in your area for free</p>
            </section>

            <section class="Features">
                <article>
                    <div class="feature-img">
                        <CreateIcon fontSize='large' />
                    </div>
                    <Feature 
                        title="testing"
                        text="dksaodkasodkasodksao"
                    />
                </article>


            </section>
            
        </main>
    ); 
}

export default Main; 