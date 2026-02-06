import Main from "./main"
import Header from "./header";
import "../src/travel.css";
import data from "./data";
export default function App(){
    const entryElement = data.map((entry) => {
        return(
            <Main
            key={entry.id}
            entry={entry}
            />
        )
    })
    return(
        <>
            <Header/>
            {entryElement}
            
        </>
    )
}