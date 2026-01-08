import { Link,useLocation } from "react-router-dom"
import "../components/styles.css"

function Home(){
 const location = useLocation();
    const course = location.state?.course;

     return(
        <>
        <div className="head">
        <Link to="/">Main</Link> 
        <Link to="/home" state={{ course: "good morning"}}>Home</Link>
        <Link to="/about" state={{ course: "CSE"}}>About</Link>
        <Link to="/contact" state={{ course: "CSE"}}>Contact</Link>
      
        <br></br>
        <h1>This is the Home page</h1>
        <p> -----{location.state?.course}-----</p>
        </div>        
        </>
    )
}

export default Home