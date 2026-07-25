import { useState } from "react"
import data from "./data";
import './styles.css'


export default function Accordion(){
    const [selected,setSelected]=useState(null);
    const [enableMulti,setenableMulti]=useState(false);
    const [multiple,setMultipleid]=useState([]);

    function handlemultiselection(getid){
        let cpyMulti=[...multiple];
        const  findIndex =cpyMulti.indexOf(getid);
        console.log(findIndex);
        if(findIndex===-1 )cpyMulti.push(getid);
        else cpyMulti.splice(findIndex,1);
        setMultipleid(cpyMulti);

    }



    function handleSingleSelection(getid){
        setSelected(getid===selected?null:getid);

    }
    console.log(selected,multiple); 
    return(
        <div className="wrapper">
            <button onClick={()=>setenableMulti(!enableMulti)}>Enable Multiselect</button>
            <div className="accordion">
            {
                data && data.length>0?
                data.map(dataItem=>(
                <div key={dataItem.id} className="item">
                    <div onClick={enableMulti?()=>handlemultiselection(dataItem.id):()=>handleSingleSelection(dataItem.id)} className="title">
                        <h3>{dataItem.question}</h3>
                        <span>+</span>
                    </div>

                    {
                        selected===dataItem.id || multiple.indexOf(dataItem.id)!==-1? 
                        <div className="content">
                            {dataItem.answer}
                        </div>:null
                    }

                </div>)):<div>no data </div>
            }</div>
        </div>
    )
}