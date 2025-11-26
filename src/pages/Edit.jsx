import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

function Edit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    destination: "",
    duration: "",
    price: "",
    image: "",
    description: "",
    available: "",
  });
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDestinations();
    fetchTour();
  }, [id]);

  const fetchDestinations = async () => {
    try {
      const response = await axios.get("http://localhost:3000/destinations");
      setDestinations(response.data);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const fetchTour = async () => {
    try {
      const response = await axios.get(`http://localhost:3000/tours/${id}`);
      setFormData(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error:", error);
      setLoading(false);
      toast.error("Không thể tải dữ liệu");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "price" || name === "available" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:3000/tours/${id}`, formData);
      toast.success("Cập nhật tour thành công");
      navigate("/list");
    } catch (error) {
      console.error("Error:", error);
      toast.error("Không thể cập nhật");
    }
  };

  if (loading) {
    return <div className="p-6">Đang tải...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Cập nhật tour</h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <div>
          <label className="block font-medium mb-1">Tên Tour</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Điểm Đến</label>
          <select
            name="destination"
            value={formData.destination}
            onChange={handleChange}
            className="w-full border px-3 py-2"
            required
          >
            <option value="">-- Chọn điểm đến --</option>
            {destinations.map((dest) => (
              <option key={dest.id} value={dest.name}>
                {dest.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-medium mb-1">Thời Gian</label>
          <input
            type="text"
            name="duration"
            value={formData.duration}
            onChange={handleChange}
            className="w-full border px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Giá (VNĐ)</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className="w-full border px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Hình ảnh (URL)</label>
          <input
            type="text"
            name="image"
            value={formData.image}
            onChange={handleChange}
            className="w-full border px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Mô Tả</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border px-3 py-2"
            required
          ></textarea>
        </div>

        <div>
          <label className="block font-medium mb-1">Còn Trống</label>
          <input
            type="number"
            name="available"
            value={formData.available}
            onChange={handleChange}
            className="w-full border px-3 py-2"
            required
          />
        </div>

        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Cập nhật
        </button>
      </form>
    </div>
  );
}

export default Edit;
