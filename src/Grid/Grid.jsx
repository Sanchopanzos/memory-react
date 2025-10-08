import "./Grid.css"
import Card from "../Card/card.jsx"


export default function Grid() {
    return (
        <div className="container">
            <Card src="/Calydon.jpg" alt="Calydon"/>
            <Card src="/OBOL.jpg" alt="Obol"/>
            <Card src="/PubSec.jpg" alt="PubSec"/>
        </div>
    )
}