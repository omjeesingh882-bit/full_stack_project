const inMemoryStore = {
    assets: [],
    nextId: 1,

    createAsset(asset) {
        const newAsset = { id: this.nextId++, ...asset };
        this.assets.push(newAsset);
        return newAsset;
    },

    getAllAssets() {
        return this.assets;
    },

    getAssetById(id) {
        return this.assets.find(asset => asset.id === id);
    },

    updateAsset(id, updatedAsset) {
        const index = this.assets.findIndex(asset => asset.id === id);
        if (index !== -1) {
            this.assets[index] = { ...this.assets[index], ...updatedAsset };
            return this.assets[index];
        }
        return null;
    },

    deleteAsset(id) {
        const index = this.assets.findIndex(asset => asset.id === id);
        if (index !== -1) {
            return this.assets.splice(index, 1)[0];
        }
        return null;
    }
};

export default inMemoryStore;