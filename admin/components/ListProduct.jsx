import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { TbTrash } from 'react-icons/tb';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { backend_url , currency} from '../src/App';

const ListProduct = ({token}) => {
  const [list, setList] = useState([]);

  const fetchList = async () => {
    try {
      const response = await axios.get( backend_url  +'/api/product/list');
      if (response.data.success) {
        setList(response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }
  };

  const removeProduct = async (id) => {
    try {
      const response = await axios.post( backend_url  +'/api/product/remove',{id},{headers: { token }});
      if (response.data.success) {
        toast.success(response.data.message);
        await fetchList(); // Refresh the list after deletion
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="w-full min-h-screen bg-gray-900 text-white p-6 flex flex-col">
      <h4 className="text-3xl font-extrabold mb-6 text-blue-400 uppercase tracking-wider">
        ⚡ Product List
      </h4>
      <div className="flex-1 overflow-auto rounded-lg shadow-lg bg-gray-800 p-4">
        <table className="w-full text-left table-auto">
          <thead className="bg-gray-700 text-blue-300">
            <tr>
              <th className="p-3">Image</th>
              <th className="p-3">Name</th>
              <th className="p-3">Description</th>
              <th className="p-3">Price</th>
              <th className="p-3">Category</th>
              <th className="p-3">Popular</th>
              <th className="p-3">Sizes</th>
              <th className="p-3">Remove</th>
            </tr>
          </thead>
          <tbody>
            {list.map((item) => (
              <tr key={item._id} className="hover:bg-gray-700 transition">
                <td className="p-3">
                  <img
                    src={item.image && item.image.length > 0 ? item.image[0] : ''}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-md border border-gray-600"
                  />
                </td>
                <td className="p-3">{item.name}</td>
                <td className="p-3 max-w-xs truncate" title={item.description}>{item.description}</td>
                <td className="p-3">{currency} {item.price}</td>
                <td className="p-3 capitalize">{item.category}</td>
                <td className="p-3">{item.popular ? 'Yes' : 'No'}</td>
                <td className="p-3">{item.sizes ? item.sizes.join(', ') : '-'}</td>
                <td className="p-3">
                  <button
                    className="text-red-500 hover:text-red-700 transition"
                    onClick={() => removeProduct(item._id)}
                  >
                    <TbTrash size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListProduct;
