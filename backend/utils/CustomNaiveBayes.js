class CustomNaiveBayes {
  constructor() {
    this.categories = new Set();
    this.wordCounts = {}; // {category: {word: count}}
    this.categoryCounts = {}; // {category: total_documents}
    this.totalDocuments = 0;
    this.vocabulary = new Set();
    this.smoothing = 1; // Laplace smoothing parameter
  }

  // Add training document
  addDocument(text, category) {
    const words = this.tokenize(text);

    // Initialize category if not exists
    if (!this.categories.has(category)) {
      this.categories.add(category);
      this.wordCounts[category] = {};
      this.categoryCounts[category] = 0;
    }

    // Count words in this document
    words.forEach((word) => {
      if (!this.wordCounts[category][word]) {
        this.wordCounts[category][word] = 0;
      }
      this.wordCounts[category][word]++;
      this.vocabulary.add(word);
    });

    this.categoryCounts[category]++;
    this.totalDocuments++;
  }

  // Tokenize text into words
  tokenize(text) {
    return text
      .toLowerCase()
      .replace(/[^\w\s]/g, "")
      .split(/\s+/)
      .filter((word) => word.length > 0)
      .map((word) => {
        // crude stemming (improve if needed)
        if (word.endsWith("ing")) return word.slice(0, -3);
        if (word.endsWith("ed")) return word.slice(0, -2);
        if (word.endsWith("es")) return word.slice(0, -2);
        if (word.endsWith("s")) return word.slice(0, -1);
        return word;
      });
  }

  // Train the classifier
  train() {
    console.log("Training Custom Naive Bayes Classifier...");
    console.log(`Categories: ${Array.from(this.categories).join(", ")}`);
    console.log(`Total documents: ${this.totalDocuments}`);
    console.log(`Vocabulary size: ${this.vocabulary.size}`);
    console.log("Training completed!");
  }

  // Calculate P(category) - prior probability
  getCategoryPrior(category) {
    return this.categoryCounts[category] / this.totalDocuments;
  }

  // Calculate P(word|category) - likelihood
  getWordLikelihood(word, category) {
    const wordCount = this.wordCounts[category][word] || 0;
    const totalWordsInCategory = Object.values(
      this.wordCounts[category]
    ).reduce((sum, count) => sum + count, 0);
    const vocabularySize = this.vocabulary.size;

    // Apply Laplace smoothing
    return (
      (wordCount + this.smoothing) /
      (totalWordsInCategory + this.smoothing * vocabularySize)
    );
  }

  // Calculate P(category|document) using Bayes theorem
  getCategoryProbability(document, category) {
    const words = this.tokenize(document);
    const prior = this.getCategoryPrior(category);

    // Calculate likelihood: P(document|category) = P(word1|category) * P(word2|category) * ...
    let likelihood = 1;
    words.forEach((word) => {
      likelihood *= this.getWordLikelihood(word, category);
    });

    // P(category|document) ∝ P(document|category) * P(category)
    return likelihood * prior;
  }

  // Classify a document
  classify(document) {
    const words = this.tokenize(document);
    if (words.length === 0) {
      return {
        category: "other",
        confidence: 0,
        allClassifications: [],
      };
    }

    const classifications = [];
    let maxProbability = 0;
    let bestCategory = "other";

    // Calculate probability for each category
    this.categories.forEach((category) => {
      const probability = this.getCategoryProbability(document, category);
      classifications.push({
        label: category,
        value: probability,
      });

      if (probability > maxProbability) {
        maxProbability = probability;
        bestCategory = category;
      }
    });

    // Normalize probabilities to get confidence scores
    const totalProbability = classifications.reduce(
      (sum, c) => sum + c.value,
      0
    );
    classifications.forEach((c) => {
      c.value = totalProbability > 0 ? c.value / totalProbability : 0;
    });

    // Sort by probability (descending)
    classifications.sort((a, b) => b.value - a.value);

    return {
      category: bestCategory,
      confidence:
        classifications.find((c) => c.label === bestCategory)?.value || 0,
      allClassifications: classifications,
    };
  }

  // Get all categories
  getAllCategories() {
    return Array.from(this.categories);
  }

  // Get category statistics
  getCategoryStats() {
    const stats = {};
    this.categories.forEach((category) => {
      stats[category] = {
        documentCount: this.categoryCounts[category],
        wordCount: Object.values(this.wordCounts[category]).reduce(
          (sum, count) => sum + count,
          0
        ),
        uniqueWords: Object.keys(this.wordCounts[category]).length,
      };
    });
    return stats;
  }

  // Get vocabulary
  getVocabulary() {
    return Array.from(this.vocabulary);
  }

  // Reset the classifier
  reset() {
    this.categories.clear();
    this.wordCounts = {};
    this.categoryCounts = {};
    this.totalDocuments = 0;
    this.vocabulary.clear();
  }
}

module.exports = CustomNaiveBayes;
