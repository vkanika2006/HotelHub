import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { addHotel, editHotel } from "../redux/hotelSlice";
import "./HotelForm.css";


function HotelForm() {
  const [image, setImage] = useState("")
  const hotels = useSelector((state) => state.hotel.hotels)
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {id} = useParams();
  const selectedHotel = hotels.find(
    (hotel) => hotel.id === Number(id)
)
const previewImage = image
  ? URL.createObjectURL(image)
  : selectedHotel?.image;

  const handleSubmit = (e) => {
  e.preventDefault();
  
  const formData = new FormData(e.target);

  const hotelData = {
    id: selectedHotel ? selectedHotel.id : Date.now(),
    name: formData.get("name"),
    description: formData.get("description"),
    price: Number(formData.get("price")),
    latitude: Number(formData.get("latitude")),
    longitude: Number(formData.get("longitude")),
    image: image instanceof File
      ? URL.createObjectURL(image)
      : selectedHotel?.image || ""
  }

  if (selectedHotel) {
    dispatch(editHotel(hotelData));
  } else {
    dispatch(addHotel(hotelData));
  }

  navigate("/");
};

  return (
    <div className="hotel-form">
      <h2>Hotels Details</h2>
       <form onSubmit={handleSubmit}>
         <div className="e-img">
        <label>Hotel Image :</label>
        <input  type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
       {previewImage && (
  <img src={previewImage}alt="Hotel Preview" width="200"/>
)}
        </div>
        <div className="form-fields">
        <div className="hotel-group-n">
        
        <label>Hotel Name :</label>
        <input type="text" name="name" placeholder="Enter Hotel Name" defaultValue={selectedHotel?.name ||""} required/>
        </div>

        <div className="hotel-group">
        <label>Description :</label>
        <textarea name="description" placeholder="Enter Hotel Description" rows="4"defaultValue={selectedHotel?.description ||""} required/>
        </div>

        <div className="hotel-group-p">
        <label>Price/Night(₹) :</label><input type="number" name="price" placeholder="Enter Hotel Price" defaultValue={selectedHotel?.price ||""} min="1" required/>
        </div>
        
        <div className="hotel-group1">
        <label>Latitude :</label>
        <input type="number" name="latitude" step="any" placeholder="Enter Latitude"  defaultValue={selectedHotel?.latitude ||""} required/>
        </div>
        
        <div className="hotel-group2">
        <label>Longitude :</label>
        <input type="number" name="longitude" step="any" placeholder="Enter Longitude"  defaultValue={selectedHotel?.longitude ||""} required/>
        </div>

        <div className="save-btn">
          <button type="submit">Save</button>
        </div>

        <div className="back-btn">
          <button id= "back-btn"onClick={() => navigate("/")}>Back</button>
        </div>
                 
      </div>  
      </form>
    </div>
  )
}

export default HotelForm