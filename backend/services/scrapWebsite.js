const axios = require('axios');
const cheerio = require("cheerio");

const scrapWebsiteContent = async (url) => {
    const { data } = await axios.get(url, {
        headers: {
            "User-Agent": "Mozilla/5.0"
        }
    });

    const $ = cheerio.load(data);
    let paragraphs = [];

    $("p").each((i, el) => {
        const text = $(el).text().trim();
        if (text.length > 80) {
            paragraphs.push(text);
        }
    })
    return paragraphs;
};

module.exports = scrapWebsiteContent;