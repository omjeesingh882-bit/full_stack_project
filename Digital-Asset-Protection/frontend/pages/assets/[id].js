import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';

const AssetDetail = () => {
    const router = useRouter();
    const { id } = router.query;
    const [asset, setAsset] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (id) {
            const fetchAsset = async () => {
                try {
                    const response = await axios.get(`/api/assets/${id}`);
                    setAsset(response.data);
                } catch (err) {
                    setError('Error fetching asset details');
                } finally {
                    setLoading(false);
                }
            };
            fetchAsset();
        }
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold">{asset.title}</h1>
            <p className="mt-2">{asset.description}</p>
            <p className="mt-2">Created at: {new Date(asset.createdAt).toLocaleString()}</p>
            <p className="mt-2">Updated at: {new Date(asset.updatedAt).toLocaleString()}</p>
        </div>
    );
};

export default AssetDetail;