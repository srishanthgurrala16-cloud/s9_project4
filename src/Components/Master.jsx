import { Link,useLocation } from "react-router-dom"
import "../components/styles.css"

function Master(){
     const location = useLocation();
     const course = location.state?.course;

    return(
        <>
        <div className="head">
        <Link to="/" state={{ course: "CSE"}}>Main</Link> 
        <Link to="/home" state={{ course: "good morning"}}>Home</Link>
        <Link to="/about" state={{ course: "CSE"}}>About</Link>
        <Link to="/contact" state={{ course: "CSE"}}>Contact</Link>
        
        <br></br>
        <h1>This is the main page u know!!!!</h1>
        <p>Im belongs to ----- CSE{location.state?.course}</p>
        </div>        
        </>
    )
}

export default Master