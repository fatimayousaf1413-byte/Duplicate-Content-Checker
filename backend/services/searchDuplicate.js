const axios = require("axios");

const searchDuplicate = async (query) => {
    const SERP_API_KEY = process.env.SERP_API_KEY;
    const response = await axios.get('https://serpapi.com/search.json', {
        params: {
            q: query,
            api_key: SERP_API_KEY,
            num: 5,
        },
    }
    )
    return response.data.organic_results || [];
};

module.exports = searchDuplicate;
