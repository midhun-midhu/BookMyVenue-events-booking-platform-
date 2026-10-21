import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function EditVenue() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [amenityList, setAmenityList] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        venue_type: "",
        location: "",
        address: "",
        capacity: "",
        price: "",
        description: "",
        amenities: [],
        image: null,
    });

    useEffect(() => {

        fetchVenue();
        fetchAmenities();

    }, []);

    const fetchVenue = async () => {

        try {

            const response = await axios.get(
                `http://127.0.0.1:8000/api/venues/${id}/`
            );

            const venue = response.data;

            setFormData({
                name: venue.name,
                venue_type: venue.venue_type,
                location: venue.location,
                address: venue.address,
                capacity: venue.capacity,
                price: venue.price,
                description: venue.description,
                amenities: venue.amenities.map(
                    (item) => item.id
                ),
                image: null,
            });

        } catch (error) {

            console.log(error);

        }

    };

    const fetchAmenities = async () => {

        try {

            const response = await axios.get(
                "http://127.0.0.1:8000/api/venues/amenities/"
            );

            setAmenityList(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

    };

    const handleCheckbox = (e) => {

        const value = Number(e.target.value);

        if (e.target.checked) {

            setFormData({
                ...formData,
                amenities: [...formData.amenities, value],
            });

        } else {

            setFormData({
                ...formData,
                amenities: formData.amenities.filter(
                    (item) => item !== value
                ),
            });

        }

    };

    const handleImage = (e) => {

        setFormData({
            ...formData,
            image: e.target.files[0],
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        const token = localStorage.getItem("access");

        const data = new FormData();

        data.append("name", formData.name);
        data.append("venue_type", formData.venue_type);
        data.append("location", formData.location);
        data.append("address", formData.address);
        data.append("capacity", formData.capacity);
        data.append("price", formData.price);
        data.append("description", formData.description);

        if (formData.image) {
            data.append("image", formData.image);
        }

        formData.amenities.forEach((id) => {
            data.append("amenity_ids", id);
        });

        try {

            await axios.put(
                `http://127.0.0.1:8000/api/venues/edit/${id}/`,
                data,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            alert("Venue Updated Successfully");

            navigate("/owner/my-venues");

        } catch (error) {

            console.log(error.response?.data);

            alert("Failed to update venue");

        }

    };

    return (

        <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-xl p-8">

            <h1 className="text-3xl font-bold mb-8">
                Edit Venue
            </h1>

            <form
                onSubmit={handleSubmit}
                className="space-y-6"
            >

                <input
                    type="text"
                    name="name"
                    placeholder="Venue Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg"
                />

                <input
                    type="text"
                    name="venue_type"
                    placeholder="Venue Type"
                    value={formData.venue_type}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg"
                />

                <input
                    type="text"
                    name="location"
                    placeholder="Location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg"
                />

                <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg"
                />

                <input
                    type="number"
                    name="capacity"
                    placeholder="Capacity"
                    value={formData.capacity}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg"
                />

                <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={formData.price}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg"
                />

                <textarea
                    rows="5"
                    name="description"
                    placeholder="Description"
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg"
                />

                <div>

                    <h3 className="font-semibold mb-3">
                        Amenities
                    </h3>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">

                        {amenityList.map((item) => (

                            <label
                                key={item.id}
                                className="flex items-center gap-2"
                            >

                                <input
                                    type="checkbox"
                                    value={item.id}
                                    checked={formData.amenities.includes(item.id)}
                                    onChange={handleCheckbox}
                                />

                                {item.name}

                            </label>

                        ))}

                    </div>

                </div>

                <input
                    type="file"
                    onChange={handleImage}
                    className="w-full border p-3 rounded-lg"
                />

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
                >
                    Update Venue
                </button>

            </form>

        </div>

    );

}

export default EditVenue;