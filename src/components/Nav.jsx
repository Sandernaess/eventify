import React from "react"; 

function Nav() {

    function openNav() {
        document.getElementById("myNav").style.width = "100%";
      }
      
      function closeNav() {
        document.getElementById("myNav").style.width = "0%";
      }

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

        <article class="hb">
            <a class="logo nav-link" href="index.html">Eventify</a>
            <span class="hb-logo" onClick={openNav}>&#9776; </span>
            <div id="myNav" class="overlay">
                <a href="javascript:void(0)" class="closebtn" onClick={closeNav}>&times;</a>
                <div class="overlay-content">
                    <a href="#">Home</a>
                    <a href="#">Events</a>
                    <a href="#">About us</a>
                    <a href="#">Sign Up</a>
                    <a href="#">Log in</a>
                </div>
            </div>
        </article>
    </nav>
}

export default Nav; 