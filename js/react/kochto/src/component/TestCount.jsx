import React,{useState} from "react";

export function TestCount(){
    const [name, setName]=useState("REACTJS")
    var lastName = "Static"

    console.log("TestCount rendered")
    
    return (
        <div>
            <h1>TestCount</h1>
            <p>{name} - {lastName}</p>
        </div>
        
    )
}