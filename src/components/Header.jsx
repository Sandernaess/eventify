import React from "react";
import '../style/header.css';
import headerimg from '../img/noteimg.svg'; 
import Zoom from '@material-ui/core/Zoom';

function Header() {
    return (
        <header class="App">
            <article class="header-info">
                <h1>Finding Events made simple</h1>
                <p id="header-text">Find local events happening in your area. With eventify you can create your own account, create events and much more. </p>
                <p></p>
                <Zoom in={true}>
                    <button class="header-btn">Get started</button>
                </Zoom>
            </article>
            
            <article class="header-illustration">
                <img class="header-img" src={headerimg}></img>
            </article>
        </header>
    ); 
}

export default Header; 