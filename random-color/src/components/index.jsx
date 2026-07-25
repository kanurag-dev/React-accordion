import { useEffect, useState } from "react"


export default function RandomColor(){
    const [typeOfColor,setTypeOfColor]=useState('hex');
    const [color,setColor]=useState('#000000');
    useEffect(()=>{
        if (typeOfColor==="hex")handleCreateRandomHEXColor();
        else handleCreateRandomRGBColor();

    },[typeOfColor])

    function randomUtility(length){
        return Math.floor(Math.random()*length);
    }
    function handleCreateRandomHEXColor(){
        const hex=[0,1,2,3,4,5,6,7,8,9,'A','B','C','D','E','F'];   
        let hexColor="#";
        for(let i=0;i<6;i++){
            hexColor+=hex[randomUtility(hex.length)];
        } 
        console.log(hexColor)   
        setColor(hexColor);
    }
    function handleCreateRandomRGBColor(){
        const r=randomUtility(256);
        const g=randomUtility(256);
        const b=randomUtility(256);
        setColor(`rgb(${r},${g},${b})`);
        console.log(`rgb(${r},${g},${b})`)
        
    }
    return(
        <div style={{width:"100vw",height:"100vh",background:color}}>
            <button onClick={()=>setTypeOfColor('hex')}>create hex</button>
            <button onClick={()=>setTypeOfColor('rgb')}>create rgb</button>
            <button onClick={typeOfColor==='hex'?handleCreateRandomHEXColor:handleCreateRandomRGBColor}>Generate Random Color</button>
            <div>
                <h3>{typeOfColor==='rgb'?"RGB":"HEX"}</h3>
                <h1>{color}</h1>
            </div>
        </div>
    )

}