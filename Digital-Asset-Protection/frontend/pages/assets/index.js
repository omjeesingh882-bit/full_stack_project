import { useEffect, useState } from 'react';
import axios from 'axios';
import AssetList from '../../components/AssetList';
import Link from 'next/link';

const AssetsPage = () => {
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

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Digital Assets</h1>
      <Link href="/assets/new" className="bg-blue-500 text-white px-4 py-2 rounded">
        Create New Asset
      </Link>
      <AssetList assets={assets} />
    </div>
  );
};

export default AssetsPage;