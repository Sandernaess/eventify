import React from "react"; 
import '../style/footer.css'
import twitter from '../img/twitter-brands.svg'
import facebook from '../img/facebook-brands.svg'
import instagram from '../img/instagram-brands.svg'

function Footer() {

    const year = new Date().getFullYear();
    return (
        <footer>
            <article class="nav-start">
                <a class="logo nav-link" href="index.html">Eventify</a>
                <a class="nav-link" href="#home">Home</a>
                <a class="nav-link" href="#events">Events</a>
                <a class="nav-link" href="#about">About</a>
            </article>

            <article class="nav-end">
                <img class="icon" src={twitter}></img>
                <img class="icon" src={facebook}></img>
                <img class="icon" src={instagram}></img>
            </article>

            <article class="footer-credits">
                <p>Developed by <a class="footer-link" href="https://sander.netlify.app/">Sander</a> © {year} </p>
            </article>
        </footer>

    ); 
}

export default Footer; 