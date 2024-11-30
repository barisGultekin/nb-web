const BASE_URL = process.env.ASSET_URL + "/assets";

const getImageUrl = (path) => `${BASE_URL}/${path}`;

export default getImageUrl;
