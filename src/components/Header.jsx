import React from "react";
import NoteIcon from '@material-ui/icons/Note'; 

function Header() {
    return (
        <header class="App">
            <h1>Manage your notes <NoteIcon /> </h1>
        </header>
    ); 
}

export default Header; 