import { useState } from 'react';
import './HotelList.css';
import { useNavigate} from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useDispatch } from "react-redux";
import { deleteHotel } from "../redux/hotelSlice";

function HotelList() {
    const dispatch = useDispatch();
    const [searchTerm, setSearchTerm] = useState("");
    const [priceFilter, setPriceFilter] = useState("all");

    const handleDelete = (id) => {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this hotel?"
      );

      if (confirmDelete) {
        dispatch(deleteHotel(id));
        alert("Hotel deleted successfully!");
      }
    };

    const navigate = useNavigate()
    const hotelData= useSelector((state)=> state.hotel.hotels)
    console.log(hotelData);

    const filteredHotels = hotelData.filter((hotel) => {
        const matchesName = hotel.name.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesPrice =
            priceFilter === "all" ||
            (priceFilter === "2000-3000" && hotel.price >= 2000 && hotel.price <= 3000) ||
            (priceFilter === "2000-5000" && hotel.price >= 2000 && hotel.price <= 5000) ||
            (priceFilter === "5000-10000" && hotel.price >= 5000 && hotel.price <= 10000);

        return matchesName && matchesPrice;
    });

    const [currentPage, setCurrentPage] = useState(1);

    const hotelsPerPage = 3;

    const indexOfLastHotel = currentPage * hotelsPerPage;
    const indexOfFirstHotel = indexOfLastHotel - hotelsPerPage;

    const currentHotels = filteredHotels.slice(
        indexOfFirstHotel,
        indexOfLastHotel
    );

    const totalPages = Math.ceil(filteredHotels.length / hotelsPerPage);

    function displayHotels() {
        return currentHotels.map((hotel) => (
            <div className="hotel-card" key={hotel.id} onClick={() =>navigate(`/hotel/${hotel.id}`)}>
                <img src={hotel.image} alt={hotel.name} />
                <h3>{hotel.name}</h3>
                <p>{hotel.description.length >60 ? hotel.description.slice(0, 60) + "...." : hotel.description}</p>
                <h4>₹{hotel.price} / Night</h4>
                <button id='one' onClick={(e) => {e.stopPropagation();navigate(`/edit-hotel/${hotel.id}`);}}>Edit</button>
                <button id='Two' onClick={(e) => {e.stopPropagation(); handleDelete(hotel.id);}}> Delete</button>
            </div>
        ));
    }

    return (
        <>
            <div className="hero-section">

                <h3>Discover Amazing<span>  Hotels </span></h3>

                <p>Book your dream stay with the best deals!</p>

                <div className="search-box">
                    <input
                        type="text" id="searchInput" placeholder="Search Hotels... " value={searchTerm} onChange={(e) => {setSearchTerm(e.target.value);setCurrentPage(1); }} />

                    <button>Search</button>
                <select id='filterPrices' value={priceFilter} onChange={(e) => { setPriceFilter(e.target.value); setCurrentPage(1);}} >
                        
                        <option value="all">All Prices</option>
                        <option value="2000-3000">₹2000 - ₹3000</option>
                        <option value="2000-5000">₹2000 - ₹5000</option>
                        <option value="5000-10000">₹5000 - ₹10000</option>
                    </select>
                </div>
                
        
                <div className='add'>
                    <button onClick={() => navigate("/add-hotel")}>+ Add Hotel</button>
                </div>

            </div>

            <div className="hotel-container">
                {displayHotels()}
            </div>

            <div className="pagination">

                <button onClick={() => setCurrentPage(currentPage - 1)}
                    disabled={currentPage === 1}>Previous</button>

                {Array.from({ length: totalPages }, (_, index) => (
                    <button key={index} className={currentPage === index + 1 ? "active" : ""} onClick={() => setCurrentPage(index + 1)} >
                        {index + 1}
                    </button>
                ))}

                <button onClick={() => setCurrentPage(currentPage + 1)} disabled={currentPage === totalPages || totalPages === 0} >
                    Next
                </button>

            </div>
            <div className="footer">
    <div className="footer-container">

        <div>
            <h2>Hotelhub</h2>
            <p>Find your perfect stay with us.</p>
            <p>© 2026 Hotelhub. All Rights Reserved.</p>
        </div>

        <div>
            <h3>Information</h3>
            <p>Privacy Policy</p>
            <p>Terms & Conditions</p>
        </div>

        <div>
            <h3>Support</h3>
            <p>Help Center</p>
            <p>Contact Support</p>
        </div>

    </div>
</div>
        </>
    );

}
export default HotelList