import { useState } from 'react';
import axios from 'axios';

const AssetForm = ({ asset, onSubmit }) => {
  const [title, setTitle] = useState(asset ? asset.title : '');
  const [description, setDescription] = useState(asset ? asset.description : '');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const assetData = { title, description };
    if (asset) {
      await axios.put(`/api/assets/${asset.id}`, assetData);
    } else {
      await axios.post('/api/assets', assetData);
    }
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
      >
        {asset ? 'Update Asset' : 'Create Asset'}
      </button>
    </form>
  );
};

export default AssetForm;