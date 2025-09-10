import {Routes,Route}from "react-router-dom"
import LOGIN from "./components/login.jsx"   
import Dashboard from "./components/dashboard.jsx" 

export default function App() {
  return (<Routes> 
  <Route path="/" element={<LOGIN/>} />
  <Route path="/dashboard" element={<Dashboard/>} />
  </Routes>)
}