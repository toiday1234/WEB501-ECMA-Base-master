import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

function List() {
  const [tours, setTours] = useState([]);

  useEffect(() => {
    fetchTours();
  }, []);

  const fetchTours = async () => {
    try {
      const response = await axios.get("http://localhost:3000/tours");
      setTours(response.data);
    } catch (error) {
      console.error("Error fetching tours:", error);
      toast.error("Không thể tải danh sách");
    }
  };

  const handleDelete = async (id) => {
    if (confirm("Bạn có chắc chắn muốn xóa?")) {
      try {
        await axios.delete(`http://localhost:3000/tours/${id}`);
        toast.success("Xóa thành công");
        fetchTours();
      } catch (error) {
        console.error("Error deleting tour:", error);
        toast.error("Không thể xóa");
      }
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Danh sách Tour</h1>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border border-gray-300 text-left">#</th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Ảnh
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Tên Tour
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Điểm Đến
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Thời Gian
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Giá (VND)
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Còn Trống
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {tours.map((tour) => (
              <tr key={tour.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border border-gray-300">{tour.id}</td>
                <td className="px-4 py-2 border border-gray-300">
                  <img src={tour.image} alt={tour.name} className="w-16 h-16 object-cover rounded" />
                </td>
                <td className="px-4 py-2 border border-gray-300">
                  {tour.name}
                </td>
                <td className="px-4 py-2 border border-gray-300">
                  {tour.destination}
                </td>
                <td className="px-4 py-2 border border-gray-300">
                  {tour.duration}
                </td>
                <td className="px-4 py-2 border border-gray-300">
                  {tour.price.toLocaleString()} VND
                </td>
                <td className="px-4 py-2 border border-gray-300">
                  {tour.available}
                </td>
                <td className="px-4 py-2 border border-gray-300">
                  <button
                    onClick={() => handleDelete(tour.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {tours.length === 0 && (
        <div className="text-center mt-6 text-gray-500">
          Không có dữ liệu
        </div>
      )}
    </div>
  );
}

export default List;
