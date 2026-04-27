exports.createAsset = (req, res) => {
    const newAsset = {
        id: Date.now(),
        ...req.body,
    };
    inMemoryStore.push(newAsset);
    res.status(201).json(newAsset);
};

exports.getAllAssets = (req, res) => {
    res.json(inMemoryStore);
};

exports.getAssetById = (req, res) => {
    const asset = inMemoryStore.find(a => a.id === parseInt(req.params.id));
    if (!asset) return res.status(404).send('Asset not found');
    res.json(asset);
};

exports.updateAsset = (req, res) => {
    const assetIndex = inMemoryStore.findIndex(a => a.id === parseInt(req.params.id));
    if (assetIndex === -1) return res.status(404).send('Asset not found');
    
    const updatedAsset = {
        ...inMemoryStore[assetIndex],
        ...req.body,
    };
    inMemoryStore[assetIndex] = updatedAsset;
    res.json(updatedAsset);
};

exports.deleteAsset = (req, res) => {
    const assetIndex = inMemoryStore.findIndex(a => a.id === parseInt(req.params.id));
    if (assetIndex === -1) return res.status(404).send('Asset not found');
    
    inMemoryStore.splice(assetIndex, 1);
    res.status(204).send();
};