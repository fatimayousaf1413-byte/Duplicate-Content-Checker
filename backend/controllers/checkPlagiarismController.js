const scrapWebsiteContent = require("../services/scrapWebsite.js")
const searchDuplicate = require("../services/searchDuplicate.js")
const calculateSmilarity = require("../utills/similarlity.js")

const checkPlagiarism = async (req, res) => {
    try {
        const { url } = req.body;
        if (!url) {
            return res.status(400).json({ success: false, error: "URL Required" })
        }
        const paragraphs = await scrapWebsiteContent(url);
        let results = [];

        for (let para of paragraphs.slice(0, 5)) {
            const searchResults = await searchDuplicate(para);

            for (let result of searchResults) {
                const snippet = result.snippet || "";
                const similarity = calculateSmilarity(para, snippet);
                if (similarity > 0.6) {
                    results.push({
                        duplicateURL: result.link,
                        matchedParagraph: para,
                        similarity: (similarity * 100).toFixed(2) + '%',
                    })
                }
            }
        }
        res.json({ success: true, results })
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: error.message });
    }
};

module.exports = checkPlagiarism;