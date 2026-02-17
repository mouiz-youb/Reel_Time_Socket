import "./App.css"
import { Routes , Route } from "react-router-dom"
import TestOne from "./components/TestOne"
function App() {
  return (
    <div className="w-screen flex justify-center items-center flex-col ">
      <Routes>
        <Route path ="/" element={<TestOne/>}/>
      </Routes>
    </div>
  )
}

export default App
