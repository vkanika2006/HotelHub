import { Routes, Route } from "react-router-dom"

import HotelList from './pages/HotelList'
import HotelForm from './pages/HotelForm'
import HotelDetails from './pages/HotelDetails'
import Navbar from './components/Navbar'

function App(){
  return(
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<HotelList />} />
      <Route path="/add-hotel" element={<HotelForm />} />
       <Route path="/edit-hotel/:id" element={<HotelForm />} />
       <Route path="/hotel/:id" element={<HotelDetails />} />

    </Routes>
    </>
  )
}

export default App
