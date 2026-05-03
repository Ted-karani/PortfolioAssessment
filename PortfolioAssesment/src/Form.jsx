import { useState } from "react"
import Button from "./Button";

export default function Form(){
    
    function preventDefault(event){
        event.preventDefault();
    }
    const newProject = {
        title,
        description,

    };
    
    
    return(
    
            <form onSubmit={preventDefault} className="Form">
                <h2>Add new Project</h2>
                


                <Button/>

            </form>
        
    )
}