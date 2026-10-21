import { useState, useEffect } from "react";
import axios from "axios";

function AddVenue() {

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

    const [amenityList, setAmenityList] = useState([]);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });

    };

    const handleCheckbox = (e) => {

        const value = Number(e.target.value);
        const checked = e.target.checked;

        if (checked) {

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

    useEffect(() => {

    axios
        .get("http://127.0.0.1:8000/api/venues/amenities/")
        .then((response) => {
            setAmenityList(response.data);
        })
        .catch((error) => {
            console.log(error);
        });

    }, []);

   const handleSubmit = async (e) => {

    e.preventDefault();

    const token = localStorage.getItem("access");

    const data = new FormData();

    data.append("name", formData.name);
    data.append("venue_type", formData.venue_type);
    data.append("location", formData.location);
    data.append("address", formData.address);
    data.append("description", formData.description);
    data.append("capacity", formData.capacity);
    data.append("price", formData.price);
    data.append("image", formData.image);

    formData.amenities.forEach((id) => {
    data.append("amenity_ids", id);
    });

    try {

        const response = await axios.post(
            "http://127.0.0.1:8000/api/venues/add/",
            data,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data",
                },
            }
        );

        console.log(response.data);
        alert("Venue Added Successfully");

    } catch (error) {

        console.log(error.response?.data);
        alert("Failed to add venue");

    }

};
    return (

        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-8">

            <h1 className="text-3xl font-bold mb-2">

                Add New Venue

            </h1>

            <p className="text-gray-500 mb-8">

                Fill in the details below to list your venue.

            </p>

            <form
                onSubmit={handleSubmit}
                className="space-y-6"
            >

                {/* Row 1 */}

                <div className="grid md:grid-cols-2 gap-6">

                    <div>

                        <label className="block font-medium mb-2">

                            Venue Name

                        </label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                            placeholder="Royal Hall"
                        />

                    </div>

                    <div>

                        <label className="block font-medium mb-2">

                            Venue Type

                        </label>

                        <select
                            name="venue_type"
                            value={formData.venue_type}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                        >

                            <option value="">
                                Select Venue Type
                            </option>

                            <option>
                                Wedding Hall
                            </option>

                            <option>
                                Banquet Hall
                            </option>

                            <option>
                                Auditorium
                            </option>

                            <option>
                                Convention Center
                            </option>

                            <option>
                                Resort
                            </option>

                        </select>

                    </div>

                </div>

                {/* Row 2 */}

                <div className="grid md:grid-cols-2 gap-6">

                    <div>

                        <label className="block font-medium mb-2">

                            Location

                        </label>

                        <input
                            type="text"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                            placeholder="Kannur"
                        />

                    </div>

                    <div>

                        <label className="block font-medium mb-2">

                            Address

                        </label>

                        <input
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                            placeholder="Street, City"
                        />

                    </div>

                </div>

                {/* Row 3 */}

                <div className="grid md:grid-cols-2 gap-6">

                    <div>

                        <label className="block font-medium mb-2">

                            Capacity

                        </label>

                        <input
                            type="number"
                            name="capacity"
                            value={formData.capacity}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                            placeholder="500"
                        />

                    </div>

                    <div>

                        <label className="block font-medium mb-2">

                            Price (₹)

                        </label>

                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                            placeholder="20000"
                        />

                    </div>

                </div>

                {/* Description */}

                <div>

                    <label className="block font-medium mb-2">

                        Description

                    </label>

                    <textarea
                        rows="5"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                        placeholder="Describe your venue..."
                    />

                </div>

                {/* Amenities */}

                <div>

                    <label className="block font-medium mb-3">

                        Amenities

                    </label>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">

                        {amenityList.map((item) => (

                            <label
                                key={item.id}
                                className="flex items-center gap-2"
                            >

                                <input
                                    type="checkbox"
                                    value={item.id}
                                    onChange={handleCheckbox}
                                />

                                {item.name}

                            </label>

                        ))}

                    </div>

                </div>

                {/* Image */}

                <div>

                    <label className="block font-medium mb-2">

                        Upload Venue Images

                    </label>

                    <input
                        type="file"
                        onChange={handleImage}
                        className="w-full border rounded-lg p-3"
                    />
                </div>

                {/* Button */}

                <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-semibold text-lg"
                >

                    Submit Venue

                </button>

            </form>

        </div>

    );

}

export default AddVenue;