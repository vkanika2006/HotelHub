import { createSlice } from '@reduxjs/toolkit'

const initialState={
    hotels: [
        {
        id: 1,
        name: "The shubu Stay",
        image: "/hotel1.jpeg",
        roomImages:[
            "/room1.jpeg",
            "/room2.jpeg"
            ],
        description: "Hotel Shubh Vilas is a modern hotel with elegant rooms and premium service, designed for a comfortable stay in the city. It is perfect for both business travellers who need a calm and convenient place and families who want a clean and relaxing stay. With neat interiors, friendly service and a peaceful atmosphere, it gives a premium experience for every guest.",
        price: 5000,
        latitude: 13.0418,
        longitude: 80.2341
    },
    {
        id: 2,
        name: "Palm Light Residency",
        image: "/hotel2.jpeg",
         roomImages:[
            "/room3.jpeg",
            "/room4.jpeg"
            ],
        description: "Palm Night Hotel looks beautiful in the evening with its warm lights and palm trees all around. It is a stunning hotel that gives a relaxing night stay away from the busy city feel. The cozy rooms, calm surroundings and glowing night view make it a perfect choice for couples and families.",
        price: 3000,
        latitude: 9.9195,
        longitude: 78.9558
    },
    {
        id: 3,
        name: "Sky Pool Heights",
        image: "/hotel3.jpeg",
         roomImages:[
            "/room5.jpeg",
            "/room6.jpeg"
            ],
        description: "Rooftop Infinity Pool Hotel is a luxury hotel known for its rooftop infinity pool and breathtaking sunset view. From the top, you can enjoy the city view while swimming in premium comfort. It is a perfect place for travellers who want luxury, relaxation and a view they will never forget.",
        price: 4500,
        latitude: 10.8620,
        longitude: 76.9558
    },
    {
    id: 4,
    name: "The Glass Nest Villa",
    image: "/hotel4.jpeg",
     roomImages:[
            "/room7.jpeg",
            "/room8.jpeg"
            ],
    description: "Modern Glass Villa is a stylish modern villa with glass walls, an open garden and luxury interiors. The glass design brings in full natural light and makes the villa look bright and classy. It is ideal for a premium family stay, photos, parties and a peaceful weekend together.",
    price: 6500,
    latitude: 11.6643,
    longitude: 78.6908
},
{
    id: 5,
    name: "Hill View Pool Villa",
    image: "/hotel5.jpeg",
     roomImages:[
            "/room9.jpeg",
            "/room10.jpeg"
            ],
    description: "Hill View Pool Villa is a luxurious villa on the hillside with a private pool, bonfire area and mountain view. It is the best place for a weekend getaway with friends or family. The cool breeze, pool mornings and bonfire nights make every moment here feel special.",
    price: 7500,
    latitude: 11.6643,
    longitude: 78.1927
},
{
    id: 6,
    name: "Green Garden",
    image: "/hotel6.jpeg",
     roomImages:[
            "/room11.jpeg",
            "/room12.jpeg"
            ],
    description: "Garden Garden is a peaceful villa surrounded by greenery and flowers. It has spacious rooms with a calm and natural vibe, perfect for people who love nature. Waking up to fresh air, birds and a green garden gives a fresh and relaxing start to the day.",
    price: 4000,
    latitude: 8.4102,
    longitude: 77.6950
},
{
    id: 7,
    name: "Sweet Home",
    image: "/hotel7.jpeg",
     roomImages:[
            "/room13.jpeg",
            "/room14.jpeg"
            ],
    description: "Sweet Home is a beautiful Spanish style villa with a private pool and courtyard. Its warm design, open courtyard and private pool give both luxury and privacy together. It is perfect for a family vacation where you can relax in your own private space.",
    price: 2500,
    latitude: 11.0168,
    longitude: 76.9558
},
{
    id: 8,
    name: "Luna Bloom Stay",
    image: "/hotel8.jpeg",
     roomImages:[
            "/room15.jpeg",
            "/room16.jpeg"
            ],
    description: " Luna Bloom Stay is a cozy tropical resort with thatched roof cottages and lush greenery all around. It is a perfect nature stay away from city noise and stress. The natural cottages, green trees and calm atmosphere make it feel like a true escape into nature.",
    price: 8500,
    latitude: 12.6170,
    longitude: 80.1930
},
{
    id: 9,
    name: "Pathway Resort",
    image: "/hotel9.jpeg",
     roomImages:[
            "/room17.jpeg",
            "/room18.jpeg"
            ],
    description: " Pathway Resort is a serene resort with palm pathways, warm lights and tropical gardens. The pathways are perfect for evening walks and peaceful moments. It is a beautiful place for families to relax, walk together and enjoy a calm tropical evening.",
    price: 3500,
    latitude: 11.3410,
    longitude: 77.7172
},
{
    id: 10,
    name: "Dream Resort",
    image: "/hotel10.jpeg",
     roomImages:[
            "/room19.jpeg",
            "/room20.jpeg"
            ],
    description: "Dream Resort is a luxury stone villa with private mini pools and warm evening lights. Its stone design and natural mountain feel make it a calm and premium stay. It is perfect for travellers who want a unique, peaceful and luxurious hill experience.",
    price: 9000,
    latitude: 10.8505,
    longitude: 76.2711
},
{
id: 11,
    name: "Silver Star Hotel",
    image: "/hotel11.jpeg",
     roomImages:[
            "/room21.jpeg",
            "/room22.jpeg"
            ],
    description: "The Silver Star Hotel is a modern white villa with a beautiful green lawn, outdoor seating and a private pool. It is ideal for family and friends get together. With a big lawn to play, seating to relax and a pool to enjoy, it is a perfect place for a fun and memorable stay.",
    price: 5500,
    latitude: 11.0168,
    longitude: 76.9558
},
{
    id: 12,
    name: "Sunshine Residency",
    image: "/hotel12.jpeg",
     roomImages:[
            "/room23.jpeg",
            "/room24.jpeg"
            ],
    description: "Sunshine Residency is a peaceful villa with a big lawn and a stunning snow mountain view. It is the best choice for nature lovers and people who want a relaxing hill stay. Watching the snow mountains from the lawn in the morning gives a calm and heavenly feeling.",
    price: 2800,
    latitude: 11.1085,
    longitude: 77.3411
}
    ]
}


const hotelSlice = createSlice({
    name: 'hotel' ,
    initialState:initialState,
    
    reducers:{
        addHotel:(state,action) =>{
            state.hotels.push(action.payload)
        },
        editHotel:(state,action) =>{
            const index = state.hotels.findIndex(
                hotel =>hotel.id ===action.payload.id
            )

            if(index !==-1){
                state.hotels[index] = action.payload
            }
        },

        deleteHotel: (state,action) =>{
            state.hotels=state.hotels.filter(
                hotel => hotel.id !==action.payload
            )
        }
    }
})


export const { addHotel,editHotel,deleteHotel } =hotelSlice.actions
export const hotelReducer = hotelSlice.reducer