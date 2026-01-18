const calculateSimilarity = (text1, text2) => {
    const words1 = new Set(text1.toLowerCase().split(/\W+/));
    const words2 = new Set(text2.toLowerCase().split(/\W+/));

    const intersection = [...words1].filter(word => words2.has(word));
    return intersection.length / Math.max(words1.size, words2.size);
};

module.exports = calculateSimilarity;