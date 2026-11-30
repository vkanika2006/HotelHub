import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import "./HotelDetails.css"

function HotelDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const hotels = useSelector((state) => state.hotel.hotels);
  console.log("URL ID:", id, "Hotels:", hotels);
const selectedHotel = hotels.find(
    (hotel) => String(hotel.id) === String(id)
);
     return (
  <div className="hotel-details">
    {selectedHotel ? (
      <>
      <div className="detail-btn">
       <button id="back" onClick={() => navigate("/")}> ← Back to List</button>
      </div>

        <img src={selectedHotel.image} alt={selectedHotel.name} />
        <h2>{selectedHotel.name}</h2>
        <p>{selectedHotel.description}</p>
       
        <div className="room-gallery">
          {selectedHotel.roomImages?.map((image,index) =>(
            <img key={index}
                 src={image}
                alt={'Room ${index+1}'}
              />
              ))}
        </div>
        <h3>₹{selectedHotel.price} / Night</h3>
        <p>Latitude: {selectedHotel.latitude}</p>
        <p>Longitude: {selectedHotel.longitude}</p>
     
        <iframe
  title="Hotel Location" width="100%"  height="300"
  style={{ border: 0, borderRadius: "10px" }} loading="lazy"allowFullScreen
  src={`https://maps.google.com/maps?q=${selectedHotel.latitude},${selectedHotel.longitude}&z=15&output=embed`}
></iframe>

        
      </>
    ) : (
      <h2>Hotel not found</h2>
    )}
  </div>
);
}

export default HotelDetails 
