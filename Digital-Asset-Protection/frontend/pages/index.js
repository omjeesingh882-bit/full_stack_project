import { useEffect, useState } from 'react';
import axios from 'axios';
import AssetList from '../components/AssetList';
import Layout from '../components/Layout';

const Home = () => {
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
    <Layout>
      <h1 className="text-2xl font-bold mb-4">Digital Asset Protection</h1>
      <AssetList assets={assets} />
    </Layout>
  );
};

export default Home;