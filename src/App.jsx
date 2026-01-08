import { BrowserRouter, Route, Routes } from "react-router-dom"
import About from "./Components/About"
import Home from "./Components/Home"
import Master from "./Components/Master"
import Contact from "./Components/Contact"


function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Master />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          
        </Routes>
      </BrowserRouter>
    </>
  )
}
export default App
