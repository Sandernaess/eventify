import React from "react"; 

function Nav() {
    return <nav>
        <article class="nav-start">
            <a class="logo nav-link" href="index.html">Eventify</a>
            <a class="nav-link" href="#home">Home</a>
            <a class="nav-link" href="#events">Events</a>
            <a class="nav-link" href="#about">About</a>
        </article>
        <article class="nav-user">
            <a class="nav-link" href="#login">Login</a>
            <a class="nav-link" href="#signup">Signup</a>
        </article>
    </nav>
}

export default Nav; 