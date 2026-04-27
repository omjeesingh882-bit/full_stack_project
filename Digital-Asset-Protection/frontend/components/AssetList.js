import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AssetList = () => {
    const [assets, setAssets] = useState([]);

    useEffect(() => {
        const fetchAssets = async () => {
            try {
                const response = await axios.get('/api/assets');
                setAssets(response.data);
            } catch (error) {
                console.error('Error fetching assets:', error);
            }
        };

        fetchAssets();
    }, []);

    const handleDelete = async (id) => {
        try {
            await axios.delete(`/api/assets/${id}`);
            setAssets(assets.filter(asset => asset.id !== id));
        } catch (error) {
            console.error('Error deleting asset:', error);
        }
    };

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Digital Assets</h2>
            <ul>
                {assets.map(asset => (
                    <li key={asset.id} className="flex justify-between items-center mb-2 p-2 border rounded">
                        <span>{asset.name}</span>
                        <button 
                            onClick={() => handleDelete(asset.id)} 
                            className="bg-red-500 text-white px-2 py-1 rounded"
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default AssetList;