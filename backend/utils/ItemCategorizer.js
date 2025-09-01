const CustomNaiveBayes = require("./CustomNaiveBayes");

class ItemCategorizer {
  constructor() {
    this.expenseCategories = [
      "food",
      "transport",
      "entertainment",
      "shopping",
      "health",
      "education",
      "bills",
      "rental",
      "travel",
      "others",
    ];

    this.incomeCategories = [
      "salary",
      "bonus",
      "business",
      "rental_income",
      "investment",
      "freelance",
      "refund",
      "others",
    ];

    // Two separate classifiers
    this.expenseClassifier = new CustomNaiveBayes();
    this.incomeClassifier = new CustomNaiveBayes();

    // Training data
    this.expenseTrainingData = this.createExpenseTrainingData();
    this.incomeTrainingData = this.createIncomeTrainingData();

    this.trainClassifiers();
  }

  // --- Training data split ---
  createExpenseTrainingData() {
    return {
      food: [
        "food",
        "meal",
        "breakfast",
        "lunch",
        "dinner",
        "snack",
        "groceries",
        "supermarket",
        "cafe",
        "restaurant",
        "drinks",
        "beverage",
        "coffee",
        "tea",
        "pizza",
        "burger",
        "chicken",
        "fruits",
        "vegetables",
        "dairy",
        "milk",
        "bread",
        "rice",
        "oil",
        "meat",
      ],
      transport: [
        "bus",
        "taxi",
        "train",
        "cab",
        "uber",
        "lyft",
        "fuel",
        "petrol",
        "diesel",
        "gasoline",
        "subway",
        "metro",
        "tram",
        "parking",
        "toll",
        "car service",
        "bike",
        "bicycle",
        "airfare",
        "flight",
        "plane ticket",
        "travel pass",
        "ride",
        "journey",
        "transport",
      ],
      entertainment: [
        "movie",
        "cinema",
        "netflix",
        "spotify",
        "concert",
        "game",
        "theatre",
        "amusement park",
        "outing",
        "fun",
        "party",
        "show",
        "tickets",
        "music",
        "series",
        "prime video",
        "disney",
        "gaming",
        "club",
        "bar",
      ],
      shopping: [
        "shopping",
        "clothes",
        "dress",
        "shoes",
        "jeans",
        "tshirt",
        "electronics",
        "gadget",
        "mobile",
        "laptop",
        "headphones",
        "amazon",
        "flipkart",
        "ebay",
        "mall",
        "furniture",
        "accessories",
        "jewelry",
        "watch",
        "bag",
        "outfit",
        "cosmetics",
        "makeup",
      ],
      health: [
        "hospital",
        "doctor",
        "medicine",
        "pharmacy",
        "chemist",
        "clinic",
        "dentist",
        "surgery",
        "checkup",
        "therapy",
        "vitamins",
        "insurance",
        "eye test",
        "optician",
        "glasses",
        "spectacles",
        "healthcare",
        "medical",
        "treatment",
        "tablet",
        "capsule",
      ],
      education: [
        "school",
        "college",
        "university",
        "books",
        "course",
        "tuition",
        "exam",
        "coaching",
        "stationery",
        "notebook",
        "pen",
        "pencil",
        "training",
        "online class",
        "certification",
        "fees",
        "textbook",
        "assignment",
        "lecture",
      ],
      bills: [
        "electricity",
        "water bill",
        "gas bill",
        "internet",
        "wifi",
        "mobile bill",
        "phone bill",
        "recharge",
        "cable",
        "tv",
        "net bill",
        "subscription",
        "utility",
        "electric bill",
        "postpaid",
        "prepaid",
        "gas connection",
      ],
      rental: [
        "rent",
        "house rent",
        "room rent",
        "apartment rent",
        "flat rent",
        "lease",
        "tenant",
        "monthly rent",
        "property rent",
        "rent payment",
        "office rent",
        "shop rent",
        "warehouse rent",
        "home rent",
        "hostel rent",
        "land rent",
      ],
      travel: [
        "trip",
        "holiday",
        "vacation",
        "hotel",
        "resort",
        "tour",
        "tour bus",
        "flight",
        "plane",
        "airfare",
        "luggage",
        "tourism",
        "sightseeing",
        "cruise",
        "visa",
        "passport",
        "road trip",
        "weekend getaway",
        "travel expense",
        "stay",
        "bus tour",
      ],
      others: [
        "gift",
        "donation",
        "charity",
        "festival",
        "wedding",
        "birthday",
        "miscellaneous",
        "other",
        "general expense",
        "unknown",
        "support expense",
        "help",
        "uncategorized",
      ],
    };
  }

  createIncomeTrainingData() {
    return {
      salary: [
        "salary",
        "paycheck",
        "wages",
        "monthly salary",
        "job income",
        "office pay",
        "basic pay",
        "stipend",
        "allowance",
        "monthly pay",
        "payroll",
        "net salary",
      ],
      bonus: [
        "bonus",
        "incentive",
        "reward",
        "commission",
        "performance bonus",
        "extra pay",
        "holiday bonus",
        "year-end bonus",
        "performance reward",
        "profit share",
      ],
      business: [
        "business",
        "sales",
        "profit",
        "revenue",
        "trade",
        "deal",
        "partnership income",
        "client payment",
        "invoice cleared",
        "shop income",
        "store sales",
        "service income",
      ],
      rental_income: [
        "rental income",
        "rent received",
        "tenant payment",
        "lease income",
        "apartment income",
        "property rent",
        "room rent income",
        "rent",
        "land rent",
        "flat income",
        "house income",
        "building rent",
      ],
      investment: [
        "investment",
        "interest",
        "dividend",
        "stocks",
        "shares",
        "mutual fund",
        "capital gain",
        "bond income",
        "crypto profit",
        "trading profit",
        "equity",
        "fund return",
      ],
      freelance: [
        "freelance",
        "gig",
        "project payment",
        "contract work",
        "side job",
        "upwork",
        "fiverr",
        "remote work",
        "part time job",
        "freelancing",
        "online project",
        "consulting fee",
      ],
      refund: [
        "refund",
        "cashback",
        "rebate",
        "returned amount",
        "reimbursement",
        "overpayment return",
        "return",
        "failed order refund",
      ],
      others: [
        "gift income",
        "donation received",
        "support",
        "pocket money",
        "miscellaneous income",
        "help received",
        "aid",
        "transfer received",
        "unknown income",
        "uncategorized income",
      ],
    };
  }

  trainClassifiers() {
    console.log("Training expense and income classifiers...");

    for (const [category, texts] of Object.entries(this.expenseTrainingData)) {
      for (const text of texts)
        this.expenseClassifier.addDocument(text, category);
    }

    for (const [category, texts] of Object.entries(this.incomeTrainingData)) {
      for (const text of texts)
        this.incomeClassifier.addDocument(text, category);
    }

    this.expenseClassifier.train();
    this.incomeClassifier.train();
    console.log("Training completed!");
  }

  // --- Keyword-based pipeline detection ---
  isIncomeRelated(title) {
    const incomeKeywords = [
      "salary",
      "paycheck",
      "wages",
      "bonus",
      "refund",
      "dividend",
      "interest",
      "freelance",
      "investment",
      "business",
      "rental income",
      "rent received",
    ];
    const t = title.toLowerCase();
    return incomeKeywords.some((k) => t.includes(k));
  }

  categorizeItem(title) {
    try {
      const lowerTitle = title.toLowerCase();

      // ✅ Exact keyword detection first
      for (const [category, keywords] of Object.entries({
        ...this.expenseTrainingData,
        ...this.incomeTrainingData,
      })) {
        if (keywords.some((k) => lowerTitle.includes(k.toLowerCase()))) {
          return {
            category,
            confidence: 1,
            allClassifications: [{ label: category, value: 1 }],
          };
        }
      }

      // ✅ Decide pipeline (income vs expense)
      const isIncome = this.isIncomeRelated(title);
      const classifier = isIncome
        ? this.incomeClassifier
        : this.expenseClassifier;

      const result = classifier.classify(title);

      if (result.confidence < 0.25) {
        return {
          category: "other",
          confidence: result.confidence,
          allClassifications: result.allClassifications,
        };
      }

      return result;
    } catch (err) {
      console.error("Error in categorization:", err);
      return { category: "other", confidence: 0, allClassifications: [] };
    }
  }

  categorizeItems(items, userId) {
    const datas = [];
    const categorySummary = {};

    for (const item of items) {
      const categorization = this.categorizeItem(item.title); // new pipeline-aware classifier

      const data = {
        user: userId, // associate with logged-in user
        title: item.title, // use item name as title
        amount: Number(item.amount), // map price -> amount
        category: categorization.category, // assign categorized category
        description: item.description || "", // simple description
        date: item.date || new Date(), // fallback current date
        confidence: categorization.confidence, // optional
      };

      datas.push(data);

      // Build category summary
      if (!categorySummary[categorization.category]) {
        categorySummary[categorization.category] = {
          totalAmount: 0,
          items: [],
        };
      }

      categorySummary[categorization.category].totalAmount += Number(
        item.amount
      );
      categorySummary[categorization.category].items.push({
        title: item.title,
        amount: Number(item.amount),
        confidence: categorization.confidence,
      });
    }

    return {
      datas,
      summary: categorySummary,
      totalItems: items.length,
      totalAmount: items.reduce((sum, item) => sum + Number(item.amount), 0),
    };
  }
}

module.exports = ItemCategorizer;
