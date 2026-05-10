const STORAGE_THEME_KEY = "smart-factory-theme";
const STORAGE_AUTH_KEY = "smart-factory-auth";
const STORAGE_USERS_KEY = "smart-factory-users";
const STORAGE_DATABASE_KEY = "smart-factory-local-database";
const DATABASE_API_BASE_URL = "http://localhost:3000/api/database";
const STORAGE_LANGUAGE_KEY = "smart-factory-language";
const STORAGE_GOALS_KEY = "smart-factory-goals";

const zeroDashboardData = {
    totalProduction: 0,
    goodProducts: 0,
    defectiveProducts: 0,
    machineFailures: 0,
    energyUsage: 0,
    workingHours: 0,
    plannedDowntime: 0,
    idealCycleTime: 0,
    productName: "",
    unitSellingPrice: 0,
    unitProductionCost: 0,
    energyCostPerKwh: 0
};

const telemetryCards = [
    { key: "totalProduction", title: "Total Production", subtitle: "Units manufactured", variant: "neutral", format: "integer", icon: "OUT" },
    { key: "goodProducts", title: "Good Products", subtitle: "Quality passed", variant: "success", format: "integer", icon: "QLT" },
    { key: "defectiveProducts", title: "Defective", subtitle: "Quality failed", variant: "danger", format: "integer", icon: "DEF" },
    { key: "oee", title: "OEE", subtitle: "Availability x Performance x Quality", variant: "accent", format: "percent", icon: "OEE" },
    { key: "availability", title: "Availability", subtitle: "Runtime vs scheduled time", variant: "info", format: "percent", icon: "AVL" },
    { key: "performance", title: "Performance", subtitle: "Actual speed vs ideal cycle", variant: "accent", format: "percent", icon: "PER" },
    { key: "qualityRate", title: "Quality Rate", subtitle: "Good units vs total units", variant: "success", format: "percent", icon: "QTY" },
    { key: "energyForGoodUnits", title: "Energy Good", subtitle: "kWh used for accepted units", variant: "success", format: "energy", icon: "EG" },
    { key: "energyWasteKwh", title: "Energy Waste", subtitle: "kWh consumed by defective units", variant: "warning", format: "energy", icon: "EWI" },
    { key: "energyWasteCost", title: "Waste Cost", subtitle: "Estimated cost of defect energy", variant: "danger", format: "currency", icon: "$" },
    { key: "mtbf", title: "MTBF", subtitle: "Mean time between failures", variant: "info", format: "hours", icon: "MTB" },
    { key: "mttr", title: "MTTR", subtitle: "Mean time to repair", variant: "warning", format: "hours", icon: "MTR" },
    { key: "revenue", title: "Revenue", subtitle: "Good products x selling price", variant: "success", format: "currency", icon: "REV" },
    { key: "productionCost", title: "Production Cost", subtitle: "Total units x unit cost", variant: "warning", format: "currency", icon: "CST" },
    { key: "grossProfit", title: "Gross Profit", subtitle: "Revenue minus production cost", variant: "accent", format: "currency", icon: "GP" },
    { key: "lossFromDefects", title: "Loss from Defects", subtitle: "Defective units x selling price", variant: "danger", format: "currency", icon: "LOSS" },
    { key: "profitMargin", title: "Profit Margin", subtitle: "Gross profit divided by revenue", variant: "info", format: "percent", icon: "PM" },
    { key: "costOfPoorQuality", title: "Cost of Poor Quality", subtitle: "Defect loss plus waste energy cost", variant: "danger", format: "currency", icon: "COPQ" }
];

const inputDetailContent = {
    totalProduction: {
        titleEn: "Total Production",
        titleAr: "ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط¥ظ†طھط§ط¬",
        english: "Total number of units produced during the selected operating period. It is the base for quality, productivity, energy, and financial calculations.",
        arabic: "ط¥ط¬ظ…ط§ظ„ظٹ ط¹ط¯ط¯ ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„طھظٹ طھظ… ط¥ظ†طھط§ط¬ظ‡ط§ ط®ظ„ط§ظ„ ظپطھط±ط© ط§ظ„طھط´ط؛ظٹظ„. ظٹظڈط³طھط®ط¯ظ… ظƒط£ط³ط§ط³ ظ„ط­ط³ط§ط¨ ط§ظ„ط¬ظˆط¯ط© ظˆط§ظ„ط¥ظ†طھط§ط¬ظٹط© ظˆط§ظ„ط·ط§ظ‚ط© ظˆط§ظ„ظ…ط¤ط´ط±ط§طھ ط§ظ„ظ…ط§ظ„ظٹط©."
    },
    workingHours: {
        titleEn: "Working Hours",
        titleAr: "ط³ط§ط¹ط§طھ ط§ظ„ط¹ظ…ظ„",
        english: "Actual operating hours for the production line. It helps calculate production per hour, availability, failure rate, MTBF, and MTTR.",
        arabic: "ط¹ط¯ط¯ ط³ط§ط¹ط§طھ طھط´ط؛ظٹظ„ ط®ط· ط§ظ„ط¥ظ†طھط§ط¬ ظپط¹ظ„ظٹظ‹ط§. ظٹط³ط§ط¹ط¯ ظپظٹ ط­ط³ط§ط¨ ط§ظ„ط¥ظ†طھط§ط¬ ظ„ظƒظ„ ط³ط§ط¹ط© ظˆط§ظ„ط¥طھط§ط­ط© ظˆظ…ط¹ط¯ظ„ ط§ظ„ط£ط¹ط·ط§ظ„ ظˆ MTBF ظˆ MTTR."
    },
    goodProducts: {
        titleEn: "Good Products",
        titleAr: "ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط©",
        english: "Units that passed quality inspection and can be sold or moved to the next stage. Used for quality rate and revenue.",
        arabic: "ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„طھظٹ ط§ط¬طھط§ط²طھ ظپط­طµ ط§ظ„ط¬ظˆط¯ط© ظˆظٹظ…ظƒظ† ط¨ظٹط¹ظ‡ط§ ط£ظˆ ظ†ظ‚ظ„ظ‡ط§ ظ„ظ„ظ…ط±ط­ظ„ط© ط§ظ„طھط§ظ„ظٹط©. طھظڈط³طھط®ط¯ظ… ظ„ط­ط³ط§ط¨ ظ…ط¹ط¯ظ„ ط§ظ„ط¬ظˆط¯ط© ظˆط§ظ„ط¥ظٹط±ط§ط¯ط§طھ."
    },
    defectiveProducts: {
        titleEn: "Defective Products",
        titleAr: "ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ظ…ط¹ظٹط¨ط©",
        english: "Units that failed quality inspection or need scrap/rework. Used to calculate defect rate, losses, and wasted energy.",
        arabic: "ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„طھظٹ ظپط´ظ„طھ ظپظٹ ظپط­طµ ط§ظ„ط¬ظˆط¯ط© ط£ظˆ طھط­طھط§ط¬ ط¥ظ„ظ‰ ط¥ط¹ط§ط¯ط© ط¹ظ…ظ„ ط£ظˆ ط¥ظ‡ظ„ط§ظƒ. طھظڈط³طھط®ط¯ظ… ظ„ط­ط³ط§ط¨ ظ…ط¹ط¯ظ„ ط§ظ„ط¹ظٹظˆط¨ ظˆط§ظ„ط®ط³ط§ط¦ط± ظˆط§ظ„ط·ط§ظ‚ط© ط§ظ„ظ…ظ‡ط¯ط±ط©."
    },
    machineFailures: {
        titleEn: "Machine Failures",
        titleAr: "ط£ط¹ط·ط§ظ„ ط§ظ„ظ…ط§ظƒظٹظ†ط§طھ",
        english: "Number of machine stops or failures recorded in the period. It affects reliability, downtime, failure rate, MTBF, and MTTR.",
        arabic: "ط¹ط¯ط¯ طھظˆظ‚ظپط§طھ ط£ظˆ ط£ط¹ط·ط§ظ„ ط§ظ„ظ…ط§ظƒظٹظ†ط§طھ ط§ظ„ظ…ط³ط¬ظ„ط© ط®ظ„ط§ظ„ ط§ظ„ظپطھط±ط©. ظٹط¤ط«ط± ط¹ظ„ظ‰ ط§ظ„ط§ط¹طھظ…ط§ط¯ظٹط© ظˆظˆظ‚طھ ط§ظ„طھظˆظ‚ظپ ظˆظ…ط¹ط¯ظ„ ط§ظ„ط£ط¹ط·ط§ظ„ ظˆ MTBF ظˆ MTTR."
    },
    energyUsage: {
        titleEn: "Energy Consumption",
        titleAr: "ط§ط³طھظ‡ظ„ط§ظƒ ط§ظ„ط·ط§ظ‚ط©",
        english: "Total energy consumed by the production line in kWh. Used to estimate energy per unit, waste energy, and energy cost.",
        arabic: "ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط·ط§ظ‚ط© ط§ظ„ظ…ط³طھظ‡ظ„ظƒط© ط¨ظˆط§ط³ط·ط© ط®ط· ط§ظ„ط¥ظ†طھط§ط¬ ط¨ط§ظ„ظƒظٹظ„ظˆظˆط§ط· ط³ط§ط¹ط©. طھظڈط³طھط®ط¯ظ… ظ„ط­ط³ط§ط¨ ط§ظ„ط·ط§ظ‚ط© ظ„ظƒظ„ ظˆط­ط¯ط© ظˆط§ظ„ط·ط§ظ‚ط© ط§ظ„ظ…ظ‡ط¯ط±ط© ظˆطھظƒظ„ظپط© ط§ظ„ط·ط§ظ‚ط©."
    },
    plannedDowntime: {
        titleEn: "Planned Downtime",
        titleAr: "ظˆظ‚طھ ط§ظ„طھظˆظ‚ظپ ط§ظ„ظ…ط®ط·ط·",
        english: "Scheduled downtime such as planned maintenance or setup time. It is subtracted from working hours when calculating productive runtime.",
        arabic: "ظˆظ‚طھ طھظˆظ‚ظپ ظ…ط®ط·ط· ظ…ط«ظ„ ط§ظ„طµظٹط§ظ†ط© ط§ظ„ظ…ط¬ط¯ظˆظ„ط© ط£ظˆ طھط¬ظ‡ظٹط² ط§ظ„ط®ط·. ظٹطھظ… ط·ط±ط­ظ‡ ظ…ظ† ط³ط§ط¹ط§طھ ط§ظ„ط¹ظ…ظ„ ط¹ظ†ط¯ ط­ط³ط§ط¨ ظˆظ‚طھ ط§ظ„طھط´ط؛ظٹظ„ ط§ظ„ظ…ظ†طھط¬."
    },
    idealCycleTime: {
        titleEn: "Ideal Cycle Time",
        titleAr: "ط²ظ…ظ† ط§ظ„ط¯ظˆط±ط© ط§ظ„ظ…ط«ط§ظ„ظٹ",
        english: "The ideal time in seconds to produce one unit under perfect conditions. Used to calculate performance and OEE.",
        arabic: "ط§ظ„ط²ظ…ظ† ط§ظ„ظ…ط«ط§ظ„ظٹ ط¨ط§ظ„ط«ظˆط§ظ†ظٹ ظ„ط¥ظ†طھط§ط¬ ظˆط­ط¯ط© ظˆط§ط­ط¯ط© ظپظٹ ط¸ط±ظˆظپ ظ…ط«ط§ظ„ظٹط©. ظٹظڈط³طھط®ط¯ظ… ظ„ط­ط³ط§ط¨ ط§ظ„ط£ط¯ط§ط، ظˆظ…ط¤ط´ط± OEE."
    },
    productName: {
        titleEn: "Product Name / Type",
        titleAr: "ط§ط³ظ… ط§ظ„ظ…ظ†طھط¬ / ط§ظ„ظ†ظˆط¹",
        english: "Name or type of the product being produced. It appears in the financial summary and exported report.",
        arabic: "ط§ط³ظ… ط£ظˆ ظ†ظˆط¹ ط§ظ„ظ…ظ†طھط¬ ط§ظ„ط°ظٹ ظٹطھظ… ط¥ظ†طھط§ط¬ظ‡. ظٹط¸ظ‡ط± ظپظٹ ط§ظ„ظ…ظ„ط®طµ ط§ظ„ظ…ط§ظ„ظٹ ظˆط§ظ„طھظ‚ط±ظٹط± ط§ظ„ظ…ظڈطµط¯ظ‘ط±."
    },
    unitSellingPrice: {
        titleEn: "Unit Selling Price",
        titleAr: "ط³ط¹ط± ط¨ظٹط¹ ط§ظ„ظˆط­ط¯ط©",
        english: "Selling price of one good unit. Used to calculate revenue and the financial loss caused by defective units.",
        arabic: "ط³ط¹ط± ط¨ظٹط¹ ط§ظ„ظˆط­ط¯ط© ط§ظ„ط¬ظٹط¯ط© ط§ظ„ظˆط§ط­ط¯ط©. ظٹظڈط³طھط®ط¯ظ… ظ„ط­ط³ط§ط¨ ط§ظ„ط¥ظٹط±ط§ط¯ط§طھ ظˆط§ظ„ط®ط³ط§ط±ط© ط§ظ„ظ…ط§ظ„ظٹط© ط§ظ„ظ†ط§طھط¬ط© ط¹ظ† ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„ظ…ط¹ظٹط¨ط©."
    },
    unitProductionCost: {
        titleEn: "Unit Production Cost",
        titleAr: "طھظƒظ„ظپط© ط¥ظ†طھط§ط¬ ط§ظ„ظˆط­ط¯ط©",
        english: "Cost to produce one unit, whether good or defective. Used to estimate total production cost and gross profit.",
        arabic: "طھظƒظ„ظپط© ط¥ظ†طھط§ط¬ ظˆط­ط¯ط© ظˆط§ط­ط¯ط© ط³ظˆط§ط، ظƒط§ظ†طھ ط¬ظٹط¯ط© ط£ظˆ ظ…ط¹ظٹط¨ط©. طھظڈط³طھط®ط¯ظ… ظ„طھظ‚ط¯ظٹط± ط¥ط¬ظ…ط§ظ„ظٹ طھظƒظ„ظپط© ط§ظ„ط¥ظ†طھط§ط¬ ظˆط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط±ط¨ط­."
    },
    energyCost: {
        titleEn: "Energy Cost per kWh",
        titleAr: "طھظƒظ„ظپط© ط§ظ„ط·ط§ظ‚ط© ظ„ظƒظ„ ظƒظٹظ„ظˆظˆط§ط· ط³ط§ط¹ط©",
        english: "Cost of one kWh of energy. Used to convert wasted energy into a financial cost.",
        arabic: "طھظƒظ„ظپط© ظƒظ„ ظƒظٹظ„ظˆظˆط§ط· ط³ط§ط¹ط© ظ…ظ† ط§ظ„ط·ط§ظ‚ط©. طھظڈط³طھط®ط¯ظ… ظ„طھط­ظˆظٹظ„ ط§ظ„ط·ط§ظ‚ط© ط§ظ„ظ…ظ‡ط¯ط±ط© ط¥ظ„ظ‰ طھظƒظ„ظپط© ظ…ط§ظ„ظٹط©."
    }
};

const metricDetails = {
    totalProduction: {
        code: "OUT",
        name: "Total Production",
        english: "Total Production measures the complete number of units manufactured by the line during the selected operating period. It matters because it gives operators a direct view of output volume and whether the line is meeting production targets. Engineers use this value as the base for throughput, quality, energy, and OEE calculations. A sudden drop can indicate stoppages, supply issues, or reduced machine speed.",
        formula: "Total Production = Good Products + Defective Products + unclassified/remaining produced units",
        tip: "If output is lower than expected, compare it with working hours, machine failures, and performance rate to find whether the issue is downtime or slow production speed.",
        arabicTitle: "ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط¥ظ†طھط§ط¬",
        arabic: "ظٹظ‚ظٹط³ ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط¥ظ†طھط§ط¬ ط§ظ„ط¹ط¯ط¯ ط§ظ„ظƒط§ظ…ظ„ ظ„ظ„ظˆط­ط¯ط§طھ ط§ظ„طھظٹ طھظ… طھطµظ†ظٹط¹ظ‡ط§ ط®ظ„ط§ظ„ ظپطھط±ط© ط§ظ„طھط´ط؛ظٹظ„ ط§ظ„ظ…ط­ط¯ط¯ط©. طھظƒظ…ظ† ط£ظ‡ظ…ظٹطھظ‡ ظپظٹ ط£ظ†ظ‡ ظٹط¹ط·ظٹ ط§ظ„ظ…ط´ط؛ظ„ظٹظ† ط±ط¤ظٹط© ظ…ط¨ط§ط´ط±ط© ظ„ط­ط¬ظ… ط§ظ„ط¥ظ†طھط§ط¬ ظˆظ…ط¯ظ‰ طھط­ظ‚ظٹظ‚ ط®ط· ط§ظ„ط¥ظ†طھط§ط¬ ظ„ظ„ط£ظ‡ط¯ط§ظپ ط§ظ„ظ…ط·ظ„ظˆط¨ط©. ظٹط³طھط®ط¯ظ…ظ‡ ط§ظ„ظ…ظ‡ظ†ط¯ط³ظˆظ† ظƒط£ط³ط§ط³ ظ„ط­ط³ط§ط¨ط§طھ ط§ظ„ط¥ظ†طھط§ط¬ظٹط© ظˆط§ظ„ط¬ظˆط¯ط© ظˆط§ظ„ط·ط§ظ‚ط© ظˆظ…ط¤ط´ط± OEE. ط£ظٹ ط§ظ†ط®ظپط§ط¶ ظ…ظپط§ط¬ط¦ ظ‚ط¯ ظٹط´ظٹط± ط¥ظ„ظ‰ طھظˆظ‚ظپط§طھطŒ ط£ظˆ ظ…ط´ط§ظƒظ„ ظپظٹ ط§ظ„ط¥ظ…ط¯ط§ط¯طŒ ط£ظˆ ط§ظ†ط®ظپط§ط¶ ط³ط±ط¹ط© ط§ظ„ظ…ط§ظƒظٹظ†ط§طھ.",
        arabicFormula: "ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط¥ظ†طھط§ط¬ = ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط© + ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ظ…ط¹ظٹط¨ط© + ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„ظ…ظ†طھط¬ط© ط؛ظٹط± ط§ظ„ظ…طµظ†ظپط©",
        arabicTip: "ط¥ط°ط§ ظƒط§ظ† ط§ظ„ط¥ظ†طھط§ط¬ ط£ظ‚ظ„ ظ…ظ† ط§ظ„ظ…طھظˆظ‚ط¹طŒ ظ‚ط§ط±ظ†ظ‡ ط¨ط³ط§ط¹ط§طھ ط§ظ„ط¹ظ…ظ„ ظˆط£ط¹ط·ط§ظ„ ط§ظ„ظ…ط§ظƒظٹظ†ط§طھ ظˆظ…ط¹ط¯ظ„ ط§ظ„ط£ط¯ط§ط، ظ„طھط­ط¯ظٹط¯ ظ‡ظ„ ط§ظ„ظ…ط´ظƒظ„ط© ط¨ط³ط¨ط¨ ط§ظ„طھظˆظ‚ظپ ط£ظ… ط¨ط·ط، ط³ط±ط¹ط© ط§ظ„ط¥ظ†طھط§ط¬."
    },
    goodProducts: {
        code: "QLT",
        name: "Good Products",
        english: "Good Products represents the number of units that passed quality inspection and are acceptable for delivery or next-stage processing. It matters because high good output means the factory is converting time, materials, and energy into usable value. Operators track this metric to confirm that production volume is not being achieved at the expense of quality. Engineers compare it with total production to calculate quality rate and defect losses.",
        formula: "Good Products = Total Production - Defective Products - rejected/unclassified units",
        tip: "If good products are low, inspect process settings, raw material quality, operator handling, and quality-control checkpoints.",
        arabicTitle: "ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط©",
        arabic: "طھظ…ط«ظ„ ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط© ط¹ط¯ط¯ ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„طھظٹ ط§ط¬طھط§ط²طھ ظپط­طµ ط§ظ„ط¬ظˆط¯ط© ظˆط£طµط¨ط­طھ طµط§ظ„ط­ط© ظ„ظ„طھط³ظ„ظٹظ… ط£ظˆ ظ„ظ„ط§ظ†طھظ‚ط§ظ„ ط¥ظ„ظ‰ ظ…ط±ط­ظ„ط© ط¥ظ†طھط§ط¬ظٹط© طھط§ظ„ظٹط©. طھظƒظ…ظ† ط£ظ‡ظ…ظٹطھظ‡ط§ ظپظٹ ط£ظ† ط§ط±طھظپط§ط¹ظ‡ط§ ظٹط¹ظ†ظٹ ط£ظ† ط§ظ„ظ…طµظ†ط¹ ظٹط­ظˆظ„ ط§ظ„ظˆظ‚طھ ظˆط§ظ„ظ…ظˆط§ط¯ ظˆط§ظ„ط·ط§ظ‚ط© ط¥ظ„ظ‰ ظ‚ظٹظ…ط© ظ‚ط§ط¨ظ„ط© ظ„ظ„ط§ط³طھط®ط¯ط§ظ…. ظٹط±ط§ظ‚ط¨ ط§ظ„ظ…ط´ط؛ظ„ظˆظ† ظ‡ط°ط§ ط§ظ„ظ…ط¤ط´ط± ظ„ظ„طھط£ظƒط¯ ظ…ظ† ط£ظ† ط²ظٹط§ط¯ط© ط§ظ„ط¥ظ†طھط§ط¬ ظ„ط§ طھط­ط¯ط« ط¹ظ„ظ‰ ط­ط³ط§ط¨ ط§ظ„ط¬ظˆط¯ط©. ظٹظ‚ط§ط±ظ†ظ‡ ط§ظ„ظ…ظ‡ظ†ط¯ط³ظˆظ† ط¨ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط¥ظ†طھط§ط¬ ظ„ط­ط³ط§ط¨ ظ…ط¹ط¯ظ„ ط§ظ„ط¬ظˆط¯ط© ظˆط®ط³ط§ط¦ط± ط§ظ„ط¹ظٹظˆط¨.",
        arabicFormula: "ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط© = ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط¥ظ†طھط§ط¬ - ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ظ…ط¹ظٹط¨ط© - ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„ظ…ط±ظپظˆط¶ط© ط£ظˆ ط؛ظٹط± ط§ظ„ظ…طµظ†ظپط©",
        arabicTip: "ط¥ط°ط§ ظƒط§ظ† ط¹ط¯ط¯ ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط© ظ…ظ†ط®ظپط¶ظ‹ط§طŒ ط§ظپط­طµ ط¥ط¹ط¯ط§ط¯ط§طھ ط§ظ„ط¹ظ…ظ„ظٹط© ظˆط¬ظˆط¯ط© ط§ظ„ظ…ظˆط§ط¯ ط§ظ„ط®ط§ظ… ظˆط·ط±ظٹظ‚ط© ط§ظ„طھط´ط؛ظٹظ„ ظˆظ†ظ‚ط§ط· ظپط­طµ ط§ظ„ط¬ظˆط¯ط©."
    },
    defectiveProducts: {
        code: "DEF",
        name: "Defective",
        english: "Defective measures the number of units that failed quality inspection or did not meet the required manufacturing standard. It matters because defects waste materials, machine time, labor effort, and energy. Operators use it to detect quality problems quickly before they become large batches of scrap or rework. Engineers analyze defect trends to identify root causes such as calibration drift, worn tools, or unstable process parameters.",
        formula: "Defective Products = Units that fail inspection or require scrap/rework",
        tip: "If defects rise above normal, pause the line for a quality check and review machine calibration, material batches, and recent process changes.",
        arabicTitle: "ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ظ…ط¹ظٹط¨ط©",
        arabic: "ظٹظ‚ظٹط³ ظ‡ط°ط§ ط§ظ„ظ…ط¤ط´ط± ط¹ط¯ط¯ ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„طھظٹ ظپط´ظ„طھ ظپظٹ ظپط­طµ ط§ظ„ط¬ظˆط¯ط© ط£ظˆ ظ„ظ… طھط­ظ‚ظ‚ ظ…ط¹ظٹط§ط± ط§ظ„طھطµظ†ظٹط¹ ط§ظ„ظ…ط·ظ„ظˆط¨. طھظƒظ…ظ† ط£ظ‡ظ…ظٹطھظ‡ ظپظٹ ط£ظ† ط§ظ„ط¹ظٹظˆط¨ طھظ‡ط¯ط± ط§ظ„ظ…ظˆط§ط¯ ظˆظˆظ‚طھ ط§ظ„ظ…ط§ظƒظٹظ†ط§طھ ظˆط¬ظ‡ط¯ ط§ظ„ط¹ظ…ط§ظ„ ظˆط§ظ„ط·ط§ظ‚ط©. ظٹط³طھط®ط¯ظ…ظ‡ ط§ظ„ظ…ط´ط؛ظ„ظˆظ† ظ„ط§ظƒطھط´ط§ظپ ظ…ط´ط§ظƒظ„ ط§ظ„ط¬ظˆط¯ط© ط¨ط³ط±ط¹ط© ظ‚ط¨ظ„ ط£ظ† طھطھط­ظˆظ„ ط¥ظ„ظ‰ ظƒظ…ظٹط© ظƒط¨ظٹط±ط© ظ…ظ† ط§ظ„ط®ط±ط¯ط© ط£ظˆ ط¥ط¹ط§ط¯ط© ط§ظ„طھط´ط؛ظٹظ„. ظٹط­ظ„ظ„ ط§ظ„ظ…ظ‡ظ†ط¯ط³ظˆظ† ط§طھط¬ط§ظ‡ط§طھ ط§ظ„ط¹ظٹظˆط¨ ظ„ظ…ط¹ط±ظپط© ط§ظ„ط£ط³ط¨ط§ط¨ ط§ظ„ط¬ط°ط±ظٹط© ظ…ط«ظ„ ط§ظ†ط­ط±ط§ظپ ط§ظ„ظ…ط¹ط§ظٹط±ط© ط£ظˆ طھط¢ظƒظ„ ط§ظ„ط£ط¯ظˆط§طھ ط£ظˆ ط¹ط¯ظ… ط§ط³طھظ‚ط±ط§ط± ط¥ط¹ط¯ط§ط¯ط§طھ ط§ظ„ط¹ظ…ظ„ظٹط©.",
        arabicFormula: "ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ظ…ط¹ظٹط¨ط© = ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„طھظٹ طھظپط´ظ„ ظپظٹ ط§ظ„ظپط­طµ ط£ظˆ طھط­طھط§ط¬ ط¥ظ„ظ‰ ط¥ظ‡ظ„ط§ظƒ ط£ظˆ ط¥ط¹ط§ط¯ط© طھط´ط؛ظٹظ„",
        arabicTip: "ط¥ط°ط§ ط§ط±طھظپط¹طھ ط§ظ„ط¹ظٹظˆط¨ ط¹ظ† ط§ظ„ظ…ط¹ط¯ظ„ ط§ظ„ط·ط¨ظٹط¹ظٹطŒ ط£ظˆظ‚ظپ ط§ظ„ط®ط· ظ…ط¤ظ‚طھظ‹ط§ ظ„ظپط­طµ ط§ظ„ط¬ظˆط¯ط© ظˆط±ط§ط¬ط¹ ظ…ط¹ط§ظٹط±ط© ط§ظ„ظ…ط§ظƒظٹظ†ط§طھ ظˆط¯ظپط¹ط§طھ ط§ظ„ظ…ظˆط§ط¯ ظˆط£ظٹ طھط؛ظٹظٹط±ط§طھ ط­ط¯ظٹط«ط© ظپظٹ ط§ظ„ط¹ظ…ظ„ظٹط©."
    },
    oee: {
        code: "OEE",
        name: "Overall Equipment Effectiveness",
        english: "OEE is a high-level industrial performance metric that combines availability, performance, and quality into one percentage. It matters because it shows how effectively the factory turns scheduled production time into good output. Operators use OEE to monitor whether losses are coming from downtime, slow cycles, or defects. Engineers use it to prioritize improvement projects based on the largest source of production loss.",
        formula: "OEE = Availability أ— Performance أ— Quality",
        tip: "If OEE is low, break it into its three components first; fix the weakest component instead of guessing at the root cause.",
        arabicTitle: "ظپط¹ط§ظ„ظٹط© ط§ظ„ظ…ط¹ط¯ط§طھ ط§ظ„ظƒظ„ظٹط©",
        arabic: "ظٹط¹ط¯ ظ…ط¤ط´ط± OEE ظ…ظ‚ظٹط§ط³ظ‹ط§ طµظ†ط§ط¹ظٹظ‹ط§ ط´ط§ظ…ظ„ظ‹ط§ ظٹط¬ظ…ط¹ ط¨ظٹظ† ط§ظ„ط¥طھط§ط­ط© ظˆط§ظ„ط£ط¯ط§ط، ظˆط§ظ„ط¬ظˆط¯ط© ظپظٹ ظ†ط³ط¨ط© ظˆط§ط­ط¯ط©. طھظƒظ…ظ† ط£ظ‡ظ…ظٹطھظ‡ ظپظٹ ط£ظ†ظ‡ ظٹظˆط¶ط­ ظ…ط¯ظ‰ ظƒظپط§ط،ط© ط§ظ„ظ…طµظ†ط¹ ظپظٹ طھط­ظˆظٹظ„ ظˆظ‚طھ ط§ظ„ط¥ظ†طھط§ط¬ ط§ظ„ظ…ط®ط·ط· ط¥ظ„ظ‰ ظ…ظ†طھط¬ط§طھ ط¬ظٹط¯ط©. ظٹط³طھط®ط¯ظ…ظ‡ ط§ظ„ظ…ط´ط؛ظ„ظˆظ† ظ„ظ…ط¹ط±ظپط© ظ‡ظ„ ط§ظ„ط®ط³ط§ط¦ط± ظ†ط§طھط¬ط© ط¹ظ† ط§ظ„طھظˆظ‚ظپط§طھ ط£ظˆ ط¨ط·ط، ط§ظ„طھط´ط؛ظٹظ„ ط£ظˆ ط§ظ„ط¹ظٹظˆط¨. ظٹط³طھط®ط¯ظ…ظ‡ ط§ظ„ظ…ظ‡ظ†ط¯ط³ظˆظ† ظ„طھط­ط¯ظٹط¯ ط£ظˆظ„ظˆظٹط§طھ ط§ظ„طھط­ط³ظٹظ† ط¨ظ†ط§ط،ظ‹ ط¹ظ„ظ‰ ط£ظƒط¨ط± ظ…طµط¯ط± ظ„ظ„ط®ط³ط§ط±ط© ط§ظ„ط¥ظ†طھط§ط¬ظٹط©.",
        arabicFormula: "OEE = ط§ظ„ط¥طھط§ط­ط© أ— ط§ظ„ط£ط¯ط§ط، أ— ط§ظ„ط¬ظˆط¯ط©",
        arabicTip: "ط¥ط°ط§ ظƒط§ظ† ظ…ط¤ط´ط± OEE ظ…ظ†ط®ظپط¶ظ‹ط§طŒ ظ‚ط³ظ‘ظ…ظ‡ ط£ظˆظ„ظ‹ط§ ط¥ظ„ظ‰ ظ…ظƒظˆظ†ط§طھظ‡ ط§ظ„ط«ظ„ط§ط«ط© ظˆط­ط¯ط¯ ط£ط¶ط¹ظپ ظ…ظƒظˆظ† ط¨ط¯ظ„ظ‹ط§ ظ…ظ† ط§ظ„طھط®ظ…ظٹظ†."
    },
    availability: {
        code: "AVL",
        name: "Availability",
        english: "Availability measures the percentage of scheduled time in which the equipment was actually running. It matters because even fast and high-quality machines cannot produce if they are stopped. Operators use availability to detect downtime problems and compare actual runtime with planned operating time. Engineers use it to evaluate maintenance effectiveness and identify chronic stoppage patterns.",
        formula: "Availability = Runtime Hours أ· Scheduled Working Hours أ— 100",
        tip: "If availability is low, review downtime logs, maintenance events, operator stops, and material waiting time.",
        arabicTitle: "ط§ظ„ط¥طھط§ط­ط©",
        arabic: "طھظ‚ظٹط³ ط§ظ„ط¥طھط§ط­ط© ظ†ط³ط¨ط© ط§ظ„ظˆظ‚طھ ط§ظ„ظ…ط®ط·ط· ط§ظ„ط°ظٹ ظƒط§ظ†طھ ظپظٹظ‡ ط§ظ„ظ…ط¹ط¯ط§طھ طھط¹ظ…ظ„ ظپط¹ظ„ظٹظ‹ط§. طھظƒظ…ظ† ط£ظ‡ظ…ظٹطھظ‡ط§ ظپظٹ ط£ظ† ط§ظ„ظ…ط§ظƒظٹظ†ط©طŒ ط­طھظ‰ ظ„ظˆ ظƒط§ظ†طھ ط³ط±ظٹط¹ط© ظˆط°ط§طھ ط¬ظˆط¯ط© ط¹ط§ظ„ظٹط©طŒ ظ„ط§ طھظ†طھط¬ ط¹ظ†ط¯ ط§ظ„طھظˆظ‚ظپ. ظٹط³طھط®ط¯ظ…ظ‡ط§ ط§ظ„ظ…ط´ط؛ظ„ظˆظ† ظ„ط§ظƒطھط´ط§ظپ ظ…ط´ط§ظƒظ„ ط§ظ„طھظˆظ‚ظپ ظˆظ…ظ‚ط§ط±ظ†ط© ظˆظ‚طھ ط§ظ„طھط´ط؛ظٹظ„ ط§ظ„ظپط¹ظ„ظٹ ط¨ط§ظ„ظˆظ‚طھ ط§ظ„ظ…ط®ط·ط·. ظٹط³طھط®ط¯ظ…ظ‡ط§ ط§ظ„ظ…ظ‡ظ†ط¯ط³ظˆظ† ظ„طھظ‚ظٹظٹظ… ظپط¹ط§ظ„ظٹط© ط§ظ„طµظٹط§ظ†ط© ظˆطھط­ط¯ظٹط¯ ط£ظ†ظ…ط§ط· ط§ظ„طھظˆظ‚ظپ ط§ظ„ظ…طھظƒط±ط±ط©.",
        arabicFormula: "ط§ظ„ط¥طھط§ط­ط© = ط³ط§ط¹ط§طھ ط§ظ„طھط´ط؛ظٹظ„ ط§ظ„ظپط¹ظ„ظٹط© أ· ط³ط§ط¹ط§طھ ط§ظ„ط¹ظ…ظ„ ط§ظ„ظ…ط®ط·ط·ط© أ— 100",
        arabicTip: "ط¥ط°ط§ ظƒط§ظ†طھ ط§ظ„ط¥طھط§ط­ط© ظ…ظ†ط®ظپط¶ط©طŒ ط±ط§ط¬ط¹ ط³ط¬ظ„ط§طھ ط§ظ„طھظˆظ‚ظپ ظˆط£ط­ط¯ط§ط« ط§ظ„طµظٹط§ظ†ط© ظˆطھظˆظ‚ظپط§طھ ط§ظ„ظ…ط´ط؛ظ„ظٹظ† ظˆط£ظˆظ‚ط§طھ ط§ظ†طھط¸ط§ط± ط§ظ„ظ…ظˆط§ط¯."
    },
    performance: {
        code: "PER",
        name: "Performance",
        english: "Performance measures how close the actual production speed is to the ideal cycle speed. It matters because a machine may be running but still losing output through slow cycles, micro-stops, or inefficient operation. Operators use performance to see whether the line is producing at the expected pace. Engineers use it to compare actual throughput against machine design capability and process standards.",
        formula: "Performance = Ideal Cycle Time أ— Total Units أ· Runtime Time أ— 100",
        tip: "If performance is low while availability is acceptable, check speed settings, feeding problems, minor stops, and operator workflow.",
        arabicTitle: "ط§ظ„ط£ط¯ط§ط،",
        arabic: "ظٹظ‚ظٹط³ ط§ظ„ط£ط¯ط§ط، ظ…ط¯ظ‰ ط§ظ‚طھط±ط§ط¨ ط³ط±ط¹ط© ط§ظ„ط¥ظ†طھط§ط¬ ط§ظ„ظپط¹ظ„ظٹط© ظ…ظ† ط³ط±ط¹ط© ط§ظ„ط¯ظˆط±ط© ط§ظ„ظ…ط«ط§ظ„ظٹط©. طھظƒظ…ظ† ط£ظ‡ظ…ظٹطھظ‡ ظپظٹ ط£ظ† ط§ظ„ظ…ط§ظƒظٹظ†ط© ظ‚ط¯ طھظƒظˆظ† طھط¹ظ…ظ„ ظ„ظƒظ†ظ‡ط§ طھط®ط³ط± ط¥ظ†طھط§ط¬ظ‹ط§ ط¨ط³ط¨ط¨ ط§ظ„ط¨ط·ط، ط£ظˆ ط§ظ„طھظˆظ‚ظپط§طھ ط§ظ„طµط؛ظٹط±ط© ط£ظˆ ط§ظ„طھط´ط؛ظٹظ„ ط؛ظٹط± ط§ظ„ظپط¹ط§ظ„. ظٹط³طھط®ط¯ظ…ظ‡ ط§ظ„ظ…ط´ط؛ظ„ظˆظ† ظ„ظ…ط¹ط±ظپط© ظ‡ظ„ ط§ظ„ط®ط· ظٹظ†طھط¬ ط¨ط§ظ„ط³ط±ط¹ط© ط§ظ„ظ…طھظˆظ‚ط¹ط©. ظٹط³طھط®ط¯ظ…ظ‡ ط§ظ„ظ…ظ‡ظ†ط¯ط³ظˆظ† ظ„ظ…ظ‚ط§ط±ظ†ط© ط§ظ„ط¥ظ†طھط§ط¬ظٹط© ط§ظ„ظپط¹ظ„ظٹط© ط¨ظ‚ط¯ط±ط© ط§ظ„ظ…ط§ظƒظٹظ†ط© ط§ظ„طھطµظ…ظٹظ…ظٹط© ظˆظ…ط¹ط§ظٹظٹط± ط§ظ„ط¹ظ…ظ„ظٹط©.",
        arabicFormula: "ط§ظ„ط£ط¯ط§ط، = ط²ظ…ظ† ط§ظ„ط¯ظˆط±ط© ط§ظ„ظ…ط«ط§ظ„ظٹ أ— ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ظˆط­ط¯ط§طھ أ· ظˆظ‚طھ ط§ظ„طھط´ط؛ظٹظ„ ط§ظ„ظپط¹ظ„ظٹ أ— 100",
        arabicTip: "ط¥ط°ط§ ظƒط§ظ† ط§ظ„ط£ط¯ط§ط، ظ…ظ†ط®ظپط¶ظ‹ط§ ظ…ط¹ ط¥طھط§ط­ط© ط¬ظٹط¯ط©طŒ ط§ظپط­طµ ط¥ط¹ط¯ط§ط¯ط§طھ ط§ظ„ط³ط±ط¹ط© ظˆظ…ط´ط§ظƒظ„ ط§ظ„طھط؛ط°ظٹط© ظˆط§ظ„طھظˆظ‚ظپط§طھ ط§ظ„طµط؛ظٹط±ط© ظˆطھط¯ظپظ‚ ط¹ظ…ظ„ ط§ظ„ظ…ط´ط؛ظ„."
    },
    qualityRate: {
        code: "QTY",
        name: "Quality Rate",
        english: "Quality Rate measures the percentage of total production that passed inspection as good product. It matters because it shows how much of the factory output is actually usable without scrap or rework. Operators use it to monitor product conformity during the shift. Engineers use it to connect defects with process settings, suppliers, tools, and inspection results.",
        formula: "Quality Rate = Good Products أ· Total Production أ— 100",
        tip: "If quality rate decreases, investigate defect categories and focus on the most frequent defect type first.",
        arabicTitle: "ظ…ط¹ط¯ظ„ ط§ظ„ط¬ظˆط¯ط©",
        arabic: "ظٹظ‚ظٹط³ ظ…ط¹ط¯ظ„ ط§ظ„ط¬ظˆط¯ط© ظ†ط³ط¨ط© ط§ظ„ط¥ظ†طھط§ط¬ ط§ظ„ظƒظ„ظٹ ط§ظ„ط°ظٹ ط§ط¬طھط§ط² ط§ظ„ظپط­طµ ظƒظ…ظ†طھط¬ ط¬ظٹط¯. طھظƒظ…ظ† ط£ظ‡ظ…ظٹطھظ‡ ظپظٹ ط£ظ†ظ‡ ظٹظˆط¶ط­ ظ…ظ‚ط¯ط§ط± ط§ظ„ط¥ظ†طھط§ط¬ ط§ظ„ظ‚ط§ط¨ظ„ ظ„ظ„ط§ط³طھط®ط¯ط§ظ… ط¯ظˆظ† ط¥ظ‡ظ„ط§ظƒ ط£ظˆ ط¥ط¹ط§ط¯ط© طھط´ط؛ظٹظ„. ظٹط³طھط®ط¯ظ…ظ‡ ط§ظ„ظ…ط´ط؛ظ„ظˆظ† ظ„ظ…ط±ط§ظ‚ط¨ط© ظ…ط·ط§ط¨ظ‚ط© ط§ظ„ظ…ظ†طھط¬ ط£ط«ظ†ط§ط، ط§ظ„ظˆط±ط¯ظٹط©. ظٹط³طھط®ط¯ظ…ظ‡ ط§ظ„ظ…ظ‡ظ†ط¯ط³ظˆظ† ظ„ط±ط¨ط· ط§ظ„ط¹ظٹظˆط¨ ط¨ط¥ط¹ط¯ط§ط¯ط§طھ ط§ظ„ط¹ظ…ظ„ظٹط© ظˆط§ظ„ظ…ظˆط±ط¯ظٹظ† ظˆط§ظ„ط£ط¯ظˆط§طھ ظˆظ†طھط§ط¦ط¬ ط§ظ„ظپط­طµ.",
        arabicFormula: "ظ…ط¹ط¯ظ„ ط§ظ„ط¬ظˆط¯ط© = ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط© أ· ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط¥ظ†طھط§ط¬ أ— 100",
        arabicTip: "ط¥ط°ط§ ط§ظ†ط®ظپط¶ ظ…ط¹ط¯ظ„ ط§ظ„ط¬ظˆط¯ط©طŒ ط­ظ„ظ„ ط£ظ†ظˆط§ط¹ ط§ظ„ط¹ظٹظˆط¨ ظˆط§ط¨ط¯ط£ ط¨ظ…ط¹ط§ظ„ط¬ط© ط£ظƒط«ط± ظ†ظˆط¹ ظ…طھظƒط±ط±."
    },
    energyForGoodUnits: {
        code: "EG",
        name: "Energy Good",
        english: "Energy Good estimates the portion of total energy that was used to produce accepted units. It matters because it separates productive energy consumption from energy wasted on defects. Operators use it to understand whether energy use is creating usable output. Engineers use it to compare energy efficiency across shifts, lines, or process settings.",
        formula: "Energy Good = Energy per Unit أ— Good Products",
        tip: "If energy for good units is high, compare energy per unit with historical baselines and inspect motors, heating systems, compressors, or idle equipment.",
        arabicTitle: "ط·ط§ظ‚ط© ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط©",
        arabic: "طھظ‚ط¯ط± ط·ط§ظ‚ط© ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط© ط§ظ„ط¬ط²ط، ظ…ظ† ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط·ط§ظ‚ط© ط§ظ„ظ…ط³طھط®ط¯ظ… ظپظٹ ط¥ظ†طھط§ط¬ ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„ظ…ظ‚ط¨ظˆظ„ط©. طھظƒظ…ظ† ط£ظ‡ظ…ظٹطھظ‡ط§ ظپظٹ ط£ظ†ظ‡ط§ طھظپطµظ„ ط§ط³طھظ‡ظ„ط§ظƒ ط§ظ„ط·ط§ظ‚ط© ط§ظ„ظ…ظ†طھط¬ ط¹ظ† ط§ظ„ط·ط§ظ‚ط© ط§ظ„ظ…ظ‡ط¯ط±ط© ظپظٹ ط§ظ„ط¹ظٹظˆط¨. ظٹط³طھط®ط¯ظ…ظ‡ط§ ط§ظ„ظ…ط´ط؛ظ„ظˆظ† ظ„ظپظ‡ظ… ظ‡ظ„ ط§ط³طھظ‡ظ„ط§ظƒ ط§ظ„ط·ط§ظ‚ط© ظٹظ†طھط¬ ظ…ط®ط±ط¬ط§طھ ظ‚ط§ط¨ظ„ط© ظ„ظ„ط§ط³طھط®ط¯ط§ظ…. ظٹط³طھط®ط¯ظ…ظ‡ط§ ط§ظ„ظ…ظ‡ظ†ط¯ط³ظˆظ† ظ„ظ…ظ‚ط§ط±ظ†ط© ظƒظپط§ط،ط© ط§ظ„ط·ط§ظ‚ط© ط¨ظٹظ† ط§ظ„ظˆط±ط¯ظٹط§طھ ط£ظˆ ط§ظ„ط®ط·ظˆط· ط£ظˆ ط¥ط¹ط¯ط§ط¯ط§طھ ط§ظ„ط¹ظ…ظ„ظٹط©.",
        arabicFormula: "ط·ط§ظ‚ط© ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط© = ط§ظ„ط·ط§ظ‚ط© ظ„ظƒظ„ ظˆط­ط¯ط© أ— ط¹ط¯ط¯ ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط©",
        arabicTip: "ط¥ط°ط§ ظƒط§ظ†طھ ط·ط§ظ‚ط© ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط© ظ…ط±طھظپط¹ط©طŒ ظ‚ط§ط±ظ† ط§ظ„ط·ط§ظ‚ط© ظ„ظƒظ„ ظˆط­ط¯ط© ط¨ط§ظ„ط¨ظٹط§ظ†ط§طھ ط§ظ„طھط§ط±ظٹط®ظٹط© ظˆط§ظپط­طµ ط§ظ„ظ…ط­ط±ظƒط§طھ ظˆط£ظ†ط¸ظ…ط© ط§ظ„طھط³ط®ظٹظ† ظˆط§ظ„ط¶ظˆط§ط؛ط· ظˆط§ظ„ظ…ط¹ط¯ط§طھ ط§ظ„ط®ط§ظ…ظ„ط©."
    },
    energyWasteKwh: {
        code: "EWI",
        name: "Energy Waste",
        english: "Energy Waste estimates how many kilowatt-hours were consumed while producing defective units. It matters because quality losses also create hidden energy losses and cost. Operators use this metric to see the energy impact of scrap and rework. Engineers use it to justify quality improvement projects with both production and sustainability evidence.",
        formula: "Energy Waste = Energy per Unit أ— Defective Products",
        tip: "If energy waste is high, reduce the defect source first; energy optimization alone will not solve waste caused by poor quality.",
        arabicTitle: "ظ‡ط¯ط± ط§ظ„ط·ط§ظ‚ط©",
        arabic: "ظٹظ‚ط¯ط± ظ‡ط¯ط± ط§ظ„ط·ط§ظ‚ط© ط¹ط¯ط¯ ط§ظ„ظƒظٹظ„ظˆظˆط§ط· ط³ط§ط¹ط© ط§ظ„طھظٹ طھظ… ط§ط³طھظ‡ظ„ط§ظƒظ‡ط§ ط£ط«ظ†ط§ط، ط¥ظ†طھط§ط¬ ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„ظ…ط¹ظٹط¨ط©. طھظƒظ…ظ† ط£ظ‡ظ…ظٹطھظ‡ ظپظٹ ط£ظ† ط®ط³ط§ط¦ط± ط§ظ„ط¬ظˆط¯ط© طھط³ط¨ط¨ ط£ظٹط¶ظ‹ط§ ط®ط³ط§ط¦ط± ط·ط§ظ‚ط© ظˆطھظƒظ„ظپط© ط؛ظٹط± ط¸ط§ظ‡ط±ط©. ظٹط³طھط®ط¯ظ…ظ‡ ط§ظ„ظ…ط´ط؛ظ„ظˆظ† ظ„ظ…ط¹ط±ظپط© ط£ط«ط± ط§ظ„ط®ط±ط¯ط© ظˆط¥ط¹ط§ط¯ط© ط§ظ„طھط´ط؛ظٹظ„ ط¹ظ„ظ‰ ط§ظ„ط·ط§ظ‚ط©. ظٹط³طھط®ط¯ظ…ظ‡ ط§ظ„ظ…ظ‡ظ†ط¯ط³ظˆظ† ظ„طھط¨ط±ظٹط± ظ…ط´ط§ط±ظٹط¹ طھط­ط³ظٹظ† ط§ظ„ط¬ظˆط¯ط© ط¨ط£ط¯ظ„ط© ط¥ظ†طھط§ط¬ظٹط© ظˆط¨ظٹط¦ظٹط© ظپظٹ ظ†ظپط³ ط§ظ„ظˆظ‚طھ.",
        arabicFormula: "ظ‡ط¯ط± ط§ظ„ط·ط§ظ‚ط© = ط§ظ„ط·ط§ظ‚ط© ظ„ظƒظ„ ظˆط­ط¯ط© أ— ط¹ط¯ط¯ ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ظ…ط¹ظٹط¨ط©",
        arabicTip: "ط¥ط°ط§ ظƒط§ظ† ظ‡ط¯ط± ط§ظ„ط·ط§ظ‚ط© ظ…ط±طھظپط¹ظ‹ط§طŒ ط¹ط§ظ„ط¬ ظ…طµط¯ط± ط§ظ„ط¹ظٹظˆط¨ ط£ظˆظ„ظ‹ط§ط› طھط­ط³ظٹظ† ط§ظ„ط·ط§ظ‚ط© ظˆط­ط¯ظ‡ ظ„ظ† ظٹط­ظ„ ط§ظ„ظ‡ط¯ط± ط§ظ„ظ†ط§طھط¬ ط¹ظ† ط¶ط¹ظپ ط§ظ„ط¬ظˆط¯ط©."
    },
    energyWasteCost: {
        code: "$",
        name: "Waste Cost",
        english: "Waste Cost converts wasted defect energy into an estimated financial value. It matters because it turns technical energy waste into a business number that managers can understand. Operators use it to see the cost impact of defects during production. Engineers use it to support decisions about maintenance, quality control, and energy-efficiency investments.",
        formula: "Waste Cost = Energy Waste kWh أ— Energy Price per kWh",
        tip: "If waste cost is rising, combine quality improvement with energy monitoring and prioritize defects that consume the most energy.",
        arabicTitle: "طھظƒظ„ظپط© ط§ظ„ظ‡ط¯ط±",
        arabic: "طھط­ظˆظ„ طھظƒظ„ظپط© ط§ظ„ظ‡ط¯ط± ط§ظ„ط·ط§ظ‚ط© ط§ظ„ظ…ظ‡ط¯ط±ط© ط¨ط³ط¨ط¨ ط§ظ„ط¹ظٹظˆط¨ ط¥ظ„ظ‰ ظ‚ظٹظ…ط© ظ…ط§ظ„ظٹط© طھظ‚ط¯ظٹط±ظٹط©. طھظƒظ…ظ† ط£ظ‡ظ…ظٹطھظ‡ط§ ظپظٹ ط£ظ†ظ‡ط§ طھط­ظˆظ„ ظ‡ط¯ط± ط§ظ„ط·ط§ظ‚ط© ط§ظ„ظپظ†ظٹ ط¥ظ„ظ‰ ط±ظ‚ظ… طھط¬ط§ط±ظٹ ظˆط§ط¶ط­ ظ„ظ„ط¥ط¯ط§ط±ط©. ظٹط³طھط®ط¯ظ…ظ‡ط§ ط§ظ„ظ…ط´ط؛ظ„ظˆظ† ظ„ظ…ط¹ط±ظپط© ط£ط«ط± ط§ظ„ط¹ظٹظˆط¨ ط¹ظ„ظ‰ ط§ظ„طھظƒظ„ظپط© ط£ط«ظ†ط§ط، ط§ظ„ط¥ظ†طھط§ط¬. ظٹط³طھط®ط¯ظ…ظ‡ط§ ط§ظ„ظ…ظ‡ظ†ط¯ط³ظˆظ† ظ„ط¯ط¹ظ… ظ‚ط±ط§ط±ط§طھ ط§ظ„طµظٹط§ظ†ط© ظˆط¶ط¨ط· ط§ظ„ط¬ظˆط¯ط© ظˆط§ظ„ط§ط³طھط«ظ…ط§ط± ظپظٹ ظƒظپط§ط،ط© ط§ظ„ط·ط§ظ‚ط©.",
        arabicFormula: "طھظƒظ„ظپط© ط§ظ„ظ‡ط¯ط± = ظ‡ط¯ط± ط§ظ„ط·ط§ظ‚ط© ط¨ط§ظ„ظƒظٹظ„ظˆظˆط§ط· ط³ط§ط¹ط© أ— ط³ط¹ط± ط§ظ„ظƒظٹظ„ظˆظˆط§ط· ط³ط§ط¹ط©",
        arabicTip: "ط¥ط°ط§ ظƒط§ظ†طھ طھظƒظ„ظپط© ط§ظ„ظ‡ط¯ط± طھط±طھظپط¹طŒ ط§ط¬ظ…ط¹ ط¨ظٹظ† طھط­ط³ظٹظ† ط§ظ„ط¬ظˆط¯ط© ظˆظ…ط±ط§ظ‚ط¨ط© ط§ظ„ط·ط§ظ‚ط© ظˆط§ط¨ط¯ط£ ط¨ط§ظ„ط¹ظٹظˆط¨ ط§ظ„طھظٹ طھط³طھظ‡ظ„ظƒ ط£ظƒط¨ط± ظ‚ط¯ط± ظ…ظ† ط§ظ„ط·ط§ظ‚ط©."
    },
    mtbf: {
        code: "MTB",
        name: "MTBF",
        english: "MTBF stands for Mean Time Between Failures and measures the average operating time between machine stops. It matters because it describes equipment reliability and how often production is interrupted. Operators use it to understand whether failures are becoming more frequent. Engineers use MTBF to plan preventive maintenance and compare reliability across machines or production lines.",
        formula: "MTBF = Productive Runtime Hours أ· Number of Failures",
        tip: "If MTBF is low, inspect recurring failure modes and schedule preventive maintenance before the next expected failure window.",
        arabicTitle: "ظ…طھظˆط³ط· ط§ظ„ط²ظ…ظ† ط¨ظٹظ† ط§ظ„ط£ط¹ط·ط§ظ„",
        arabic: "ظٹط±ظ…ط² MTBF ط¥ظ„ظ‰ ظ…طھظˆط³ط· ط§ظ„ط²ظ…ظ† ط¨ظٹظ† ط§ظ„ط£ط¹ط·ط§ظ„ ظˆظٹظ‚ظٹط³ ظ…طھظˆط³ط· ظˆظ‚طھ ط§ظ„طھط´ط؛ظٹظ„ ط¨ظٹظ† طھظˆظ‚ظپط§طھ ط§ظ„ظ…ط§ظƒظٹظ†ط©. طھظƒظ…ظ† ط£ظ‡ظ…ظٹطھظ‡ ظپظٹ ط£ظ†ظ‡ ظٹظˆط¶ط­ ظ…ظˆط«ظˆظ‚ظٹط© ط§ظ„ظ…ط¹ط¯ط§طھ ظˆظ…ط¯ظ‰ طھظƒط±ط§ط± ط§ظ†ظ‚ط·ط§ط¹ ط§ظ„ط¥ظ†طھط§ط¬. ظٹط³طھط®ط¯ظ…ظ‡ ط§ظ„ظ…ط´ط؛ظ„ظˆظ† ظ„ظ…ط¹ط±ظپط© ظ‡ظ„ ط§ظ„ط£ط¹ط·ط§ظ„ ط£طµط¨ط­طھ ط£ظƒط«ط± طھظƒط±ط§ط±ظ‹ط§. ظٹط³طھط®ط¯ظ…ظ‡ ط§ظ„ظ…ظ‡ظ†ط¯ط³ظˆظ† ظ„طھط®ط·ظٹط· ط§ظ„طµظٹط§ظ†ط© ط§ظ„ظˆظ‚ط§ط¦ظٹط© ظˆظ…ظ‚ط§ط±ظ†ط© ظ…ظˆط«ظˆظ‚ظٹط© ط§ظ„ظ…ط§ظƒظٹظ†ط§طھ ط£ظˆ ط®ط·ظˆط· ط§ظ„ط¥ظ†طھط§ط¬.",
        arabicFormula: "MTBF = ط³ط§ط¹ط§طھ ط§ظ„طھط´ط؛ظٹظ„ ط§ظ„ط¥ظ†طھط§ط¬ظٹط© أ· ط¹ط¯ط¯ ط§ظ„ط£ط¹ط·ط§ظ„",
        arabicTip: "ط¥ط°ط§ ظƒط§ظ† MTBF ظ…ظ†ط®ظپط¶ظ‹ط§طŒ ط§ظپط­طµ ط£ظ†ظ…ط§ط· ط§ظ„ط£ط¹ط·ط§ظ„ ط§ظ„ظ…طھظƒط±ط±ط© ظˆط¬ط¯ظˆظ„ طµظٹط§ظ†ط© ظˆظ‚ط§ط¦ظٹط© ظ‚ط¨ظ„ ظ†ط§ظپط°ط© ط§ظ„ط¹ط·ظ„ ط§ظ„ظ…طھظˆظ‚ط¹ط© ط§ظ„طھط§ظ„ظٹط©."
    },
    mttr: {
        code: "MTR",
        name: "MTTR",
        english: "MTTR stands for Mean Time To Repair and measures the average time needed to recover from a failure. It matters because short repair time reduces downtime and helps the line return to production faster. Operators use it to evaluate how quickly issues are resolved during a shift. Engineers use MTTR to improve maintenance procedures, spare-part readiness, and troubleshooting standards.",
        formula: "MTTR = Total Repair/Downtime Hours أ· Number of Failures",
        tip: "If MTTR is high, improve spare-parts availability, troubleshooting guides, technician response time, and repair standardization.",
        arabicTitle: "ظ…طھظˆط³ط· ط²ظ…ظ† ط§ظ„ط¥طµظ„ط§ط­",
        arabic: "ظٹط±ظ…ط² MTTR ط¥ظ„ظ‰ ظ…طھظˆط³ط· ط²ظ…ظ† ط§ظ„ط¥طµظ„ط§ط­ ظˆظٹظ‚ظٹط³ ظ…طھظˆط³ط· ط§ظ„ظˆظ‚طھ ط§ظ„ظ„ط§ط²ظ… ظ„ظ„طھط¹ط§ظپظٹ ظ…ظ† ط§ظ„ط¹ط·ظ„. طھظƒظ…ظ† ط£ظ‡ظ…ظٹطھظ‡ ظپظٹ ط£ظ† طھظ‚ظ„ظٹظ„ ط²ظ…ظ† ط§ظ„ط¥طµظ„ط§ط­ ظٹط®ظپط¶ ط§ظ„طھظˆظ‚ظپ ظˆظٹط³ط§ط¹ط¯ ط§ظ„ط®ط· ط¹ظ„ظ‰ ط§ظ„ط¹ظˆط¯ط© ظ„ظ„ط¥ظ†طھط§ط¬ ط¨ط³ط±ط¹ط©. ظٹط³طھط®ط¯ظ…ظ‡ ط§ظ„ظ…ط´ط؛ظ„ظˆظ† ظ„طھظ‚ظٹظٹظ… ط³ط±ط¹ط© ط­ظ„ ط§ظ„ظ…ط´ط§ظƒظ„ ط£ط«ظ†ط§ط، ط§ظ„ظˆط±ط¯ظٹط©. ظٹط³طھط®ط¯ظ…ظ‡ ط§ظ„ظ…ظ‡ظ†ط¯ط³ظˆظ† ظ„طھط­ط³ظٹظ† ط¥ط¬ط±ط§ط،ط§طھ ط§ظ„طµظٹط§ظ†ط© ظˆط¬ط§ظ‡ط²ظٹط© ظ‚ط·ط¹ ط§ظ„ط؛ظٹط§ط± ظˆظ…ط¹ط§ظٹظٹط± ط§ظ„طھط´ط®ظٹطµ ظˆط§ظ„ط¥طµظ„ط§ط­.",
        arabicFormula: "MTTR = ط¥ط¬ظ…ط§ظ„ظٹ ط³ط§ط¹ط§طھ ط§ظ„ط¥طµظ„ط§ط­ ط£ظˆ ط§ظ„طھظˆظ‚ظپ أ· ط¹ط¯ط¯ ط§ظ„ط£ط¹ط·ط§ظ„",
        arabicTip: "ط¥ط°ط§ ظƒط§ظ† MTTR ظ…ط±طھظپط¹ظ‹ط§طŒ ط­ط³ظ‘ظ† طھظˆظپط± ظ‚ط·ط¹ ط§ظ„ط؛ظٹط§ط± ظˆط£ط¯ظ„ط© ط§ظ„طھط´ط®ظٹطµ ظˆط³ط±ط¹ط© ط§ط³طھط¬ط§ط¨ط© ط§ظ„ظپظ†ظٹظٹظ† ظˆطھظˆط­ظٹط¯ ط®ط·ظˆط§طھ ط§ظ„ط¥طµظ„ط§ط­."
    }
};

let currentDashboardData = cloneDashboardData(zeroDashboardData);
let currentMetrics;
let resizeTimer;
let chartResizeObserver;
let productionBreakdownChart;
let qualityRatioChart;
let operationalTrendsChart;
let currentAuth = null;
let currentLanguage = localStorage.getItem(STORAGE_LANGUAGE_KEY) || "en";
let conversationAnswers = [];
let currentQuestionIndex = 0;
let pendingRecommendationMetrics = null;
let advisorFlowActive = false;
let latestRecommendations = [];
let geminiSummaryHasContent = false;

const analyticsForm = document.getElementById("analyticsForm");
const restoreDefaultsButton = document.getElementById("restoreDefaultsButton");
const exportReportButton = document.getElementById("exportReportButton");
const inputStatus = document.getElementById("inputStatus");
const industrialBackgroundCanvas = document.getElementById("industrialBackgroundCanvas");
const telemetryGrid = document.getElementById("telemetryGrid");
const financialSummaryPanel = document.getElementById("financialSummaryPanel");
const recommendationsList = document.getElementById("recommendationsList");
const geminiSummaryButton = document.getElementById("geminiSummaryButton");
const geminiSummaryStatus = document.getElementById("geminiSummaryStatus");
const geminiSummaryOutput = document.getElementById("geminiSummaryOutput");
const chartContainers = document.querySelectorAll("[data-chart-container]");
const themeToggleButtons = document.querySelectorAll(".theme-toggle");
const languageToggleButtons = document.querySelectorAll("[data-language-toggle]");
const heroThemeState = document.getElementById("heroThemeState");
const heroAnalyticsState = document.getElementById("heroAnalyticsState");
const heroAccessRole = document.getElementById("heroAccessRole");
const breakdownNote = document.getElementById("breakdownNote");
const authShell = document.getElementById("authShell");
const appShell = document.getElementById("appShell");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const loginTabButton = document.getElementById("loginTabButton");
const signupTabButton = document.getElementById("signupTabButton");
const loginPanel = document.getElementById("loginPanel");
const signupPanel = document.getElementById("signupPanel");
const loginStatus = document.getElementById("loginStatus");
const signupStatus = document.getElementById("signupStatus");
const loginEmailInput = document.getElementById("loginEmailInput");
const loginPasswordInput = document.getElementById("loginPasswordInput");
const signupNameInput = document.getElementById("signupNameInput");
const signupEmailInput = document.getElementById("signupEmailInput");
const signupPasswordInput = document.getElementById("signupPasswordInput");
const logoutButton = document.getElementById("logoutButton");
const userRoleBadge = document.getElementById("userRoleBadge");
const accessStatus = document.getElementById("accessStatus");
const questionProgress = document.getElementById("questionProgress");
const questionChatLog = document.getElementById("questionChatLog");
const questionOptions = document.getElementById("questionOptions");
const recommendationLoading = document.getElementById("recommendationLoading");

const advisorQuestions = [
    {
        id: "priority",
        questionKey: "advisorQuestion1",
        options: [
            { value: "increase-output", labelKey: "advisorQ1Output" },
            { value: "improve-quality", labelKey: "advisorQ1Quality" },
            { value: "reduce-energy", labelKey: "advisorQ1Energy" },
            { value: "minimize-failures", labelKey: "advisorQ1Failures" }
        ]
    },
    {
        id: "challenge",
        questionKey: "advisorQuestion2",
        options: [
            { value: "high-defects", labelKey: "advisorQ2Defects" },
            { value: "high-energy-cost", labelKey: "advisorQ2Energy" },
            { value: "machine-downtime", labelKey: "advisorQ2Downtime" },
            { value: "labor-efficiency", labelKey: "advisorQ2Labor" }
        ]
    },
    {
        id: "timeline",
        questionKey: "advisorQuestion3",
        options: [
            { value: "this-week", labelKey: "advisorQ3Week" },
            { value: "this-month", labelKey: "advisorQ3Month" },
            { value: "next-quarter", labelKey: "advisorQ3Quarter" },
            { value: "ongoing", labelKey: "advisorQ3Ongoing" }
        ]
    }
];

const WINDOWS_1256_BYTE_BY_CHAR = {
    "€": 0x80,
    "پ": 0x81,
    "‚": 0x82,
    "ƒ": 0x83,
    "„": 0x84,
    "…": 0x85,
    "†": 0x86,
    "‡": 0x87,
    "ˆ": 0x88,
    "‰": 0x89,
    "ٹ": 0x8a,
    "‹": 0x8b,
    "Œ": 0x8c,
    "چ": 0x8d,
    "ژ": 0x8e,
    "ڈ": 0x8f,
    "گ": 0x90,
    "‘": 0x91,
    "’": 0x92,
    "“": 0x93,
    "”": 0x94,
    "•": 0x95,
    "–": 0x96,
    "—": 0x97,
    "ک": 0x98,
    "™": 0x99,
    "ڑ": 0x9a,
    "›": 0x9b,
    "œ": 0x9c,
    "‌": 0x9d,
    "‍": 0x9e,
    "ں": 0x9f,
    " ": 0xa0,
    "،": 0xa1,
    "¢": 0xa2,
    "£": 0xa3,
    "¤": 0xa4,
    "¥": 0xa5,
    "¦": 0xa6,
    "§": 0xa7,
    "¨": 0xa8,
    "©": 0xa9,
    "ھ": 0xaa,
    "«": 0xab,
    "¬": 0xac,
    "­": 0xad,
    "®": 0xae,
    "¯": 0xaf,
    "°": 0xb0,
    "±": 0xb1,
    "²": 0xb2,
    "³": 0xb3,
    "´": 0xb4,
    "µ": 0xb5,
    "¶": 0xb6,
    "·": 0xb7,
    "¸": 0xb8,
    "¹": 0xb9,
    "؛": 0xba,
    "»": 0xbb,
    "¼": 0xbc,
    "½": 0xbd,
    "¾": 0xbe,
    "؟": 0xbf,
    "ہ": 0xc0,
    "ء": 0xc1,
    "آ": 0xc2,
    "أ": 0xc3,
    "ؤ": 0xc4,
    "إ": 0xc5,
    "ئ": 0xc6,
    "ا": 0xc7,
    "ب": 0xc8,
    "ة": 0xc9,
    "ت": 0xca,
    "ث": 0xcb,
    "ج": 0xcc,
    "ح": 0xcd,
    "خ": 0xce,
    "د": 0xcf,
    "ذ": 0xd0,
    "ر": 0xd1,
    "ز": 0xd2,
    "س": 0xd3,
    "ش": 0xd4,
    "ص": 0xd5,
    "ض": 0xd6,
    "×": 0xd7,
    "ط": 0xd8,
    "ظ": 0xd9,
    "ع": 0xda,
    "غ": 0xdb,
    "ـ": 0xdc,
    "ف": 0xdd,
    "ق": 0xde,
    "ك": 0xdf,
    "à": 0xe0,
    "ل": 0xe1,
    "â": 0xe2,
    "م": 0xe3,
    "ن": 0xe4,
    "ه": 0xe5,
    "و": 0xe6,
    "ç": 0xe7,
    "è": 0xe8,
    "é": 0xe9,
    "ê": 0xea,
    "ë": 0xeb,
    "ى": 0xec,
    "ي": 0xed,
    "î": 0xee,
    "ï": 0xef,
    "ً": 0xf0,
    "ٌ": 0xf1,
    "ٍ": 0xf2,
    "َ": 0xf3,
    "ô": 0xf4,
    "ُ": 0xf5,
    "ِ": 0xf6,
    "÷": 0xf7,
    "ّ": 0xf8,
    "ù": 0xf9,
    "ْ": 0xfa,
    "û": 0xfb,
    "ü": 0xfc,
    "ý": 0xfd,
    "þ": 0xfe,
    "ے": 0xff
};

const inputElements = {
    totalProduction: document.getElementById("totalProductionInput"),
    goodProducts: document.getElementById("goodUnitsInput"),
    defectiveProducts: document.getElementById("defectiveUnitsInput"),
    machineFailures: document.getElementById("machineFailuresInput"),
    energyUsage: document.getElementById("energyUsageInput"),
    workingHours: document.getElementById("workingHoursInput"),
    plannedDowntime: document.getElementById("plannedDowntimeInput"),
    idealCycleTime: document.getElementById("idealCycleTimeInput"),
    productName: document.getElementById("productNameInput"),
    unitSellingPrice: document.getElementById("unitSellingPriceInput"),
    unitProductionCost: document.getElementById("unitProductionCostInput"),
    energyCostPerKwh: document.getElementById("energyCostInput")
};

const translations = {
    en: {
        htmlLang: "en",
        toggleLabel: "ط§ظ„ط¹ط±ط¨ظٹط©",
        lightMode: "Light Mode",
        darkMode: "Dark Mode",
        activeLight: "Active: Light",
        activeDark: "Active: Dark",
        authReady: "AUTHENTICATION READY",
        secureAccess: "Secure Factory Access / Local Account Vault",
        accessTitleA: "Smart Factory",
        accessTitleB: "Access Gateway",
        authDescription: "Create a local account, then sign in to enter the smart factory command center. Authentication is handled entirely in the browser using secure front-end state stored in localStorage.",
        signup: "Sign Up",
        login: "Login",
        createAccountTitle: "Create A Local Account",
        createAccountCopy: "Register with your name, email address, and password to provision a persistent browser session.",
        resumeTitle: "Resume Your Session",
        resumeCopy: "Sign in with the same credentials later. Your authenticated session remains available until logout.",
        factoryAuth: "Factory Authentication",
        accessCommand: "Access Command Center",
        authCardCopy: "Create an account or sign in with an existing one to initialize secure access to the production environment.",
        email: "Email Address",
        password: "Password",
        fullName: "Full Name",
        loginHint: "Sign in with an existing account to continue.",
        signupHint: "Create an account to unlock the dashboard experience.",
        createAccountButton: "Create Account",
        commandPlatform: "Command Platform",
        home: "Home",
        dashboard: "Dashboard",
        analytics: "Analytics",
        logout: "Logout",
        session: "Session",
        guest: "Guest",
        systemOnline: "SYSTEM ONLINE",
        industrialNetwork: "Industrial Intelligence / Factory Network",
        heroTitleA: "Smart Factory",
        heroTitleB: "Command Center",
        heroCopy: "A premium operations homepage for telemetry-driven production control, live monitoring, adaptive quality insights, and smart factory recommendations in one unified command surface.",
        enterDashboard: "Enter Dashboard",
        viewAnalytics: "View Analytics",
        liveTelemetry: "Live Telemetry",
        networkUptime: "Network uptime",
        primaryLine: "Primary line",
        analyticsState: "Analytics state",
        signedIn: "Signed in",
        themeMode: "Theme mode",
        inputLayer: "Telemetry Input Layer",
        inputParameters: "Input Parameters",
        systemConfig: "System Configuration",
        systemConfigCopy: "Adjust the simulated factory output and resource consumption parameters.",
        demoStatus: "Demo telemetry loaded. Adjust values or generate a new data stream.",
        accessRequired: "Authentication required before dashboard access.",
        accessActive: "Authenticated session active. Full dashboard controls unlocked.",
        totalProduction: "Total Production",
        totalProductionUnits: "Total Production (Units)",
        workingHours: "Working Hours",
        workingHoursH: "Working Hours (H)",
        goodProducts: "Good Products",
        goodProductsUnits: "Good Products (Units)",
        defectiveProducts: "Defective Products",
        defectiveProductsUnits: "Defective Products (Units)",
        machineFailures: "Machine Failures",
        machineFailuresCount: "Machine Failures (Count)",
        energyConsumption: "Energy Consumption (kWh)",
        plannedDowntime: "Planned Downtime",
        plannedDowntimeH: "Planned Downtime (H)",
        idealCycleTime: "Ideal Cycle Time",
        idealCycleTimeSec: "Ideal Cycle Time (Sec/Unit)",
        oee: "OEE",
        availability: "Availability",
        performance: "Performance",
        qualityRate: "Quality Rate",
        energyWaste: "Energy Waste",
        wasteCost: "Waste Cost",
        mtbf: "MTBF",
        mttr: "MTTR",
        generateTelemetry: "Generate Telemetry",
        restoreDefaults: "Restore Default State",
        exportReport: "Export Report",
        liveMonitoring: "Live Monitoring",
        dataStreamActive: "Data Stream Active",
        adaptiveGuidance: "Adaptive Guidance",
        smartRecommendations: "Smart Recommendations",
        goalProfile: "AI Advisor Flow",
        personalize: "Answer Before Recommendations",
        goalCopy: "After telemetry is generated, answer three chat-style questions so the advisor can tailor the recommendations.",
        profileReady: "Ready",
        advisorIdle: "Click Generate Telemetry to start the advisor questions.",
        advisorProgressReady: "Ready",
        advisorProgress: "Question {current} of {total}",
        advisorLoading: "Analyzing telemetry and answers...",
        advisorQuestion1: "What is your main production priority right now?",
        advisorQ1Output: "ًںڑ€ Increase output volume",
        advisorQ1Quality: "âœ… Improve product quality",
        advisorQ1Energy: "âڑ، Reduce energy consumption",
        advisorQ1Failures: "ًں”§ Minimize machine failures",
        advisorQuestion2: "What is your biggest operational challenge today?",
        advisorQ2Defects: "ًں“‰ High defect rate",
        advisorQ2Energy: "ًں’¸ High energy cost",
        advisorQ2Downtime: "âڈ±ï¸ڈ Machine downtime",
        advisorQ2Labor: "ًں‘· Labor efficiency",
        advisorQuestion3: "How fast do you need results?",
        advisorQ3Week: "ًں“… This week",
        advisorQ3Month: "ًں“† This month",
        advisorQ3Quarter: "ًں—“ï¸ڈ Next quarter",
        advisorQ3Ongoing: "ًں”„ Ongoing optimization",
        recommendationsReady: "AI recommendations ready",
        recommendationCardEyebrow: "AI Recommendation",
        mainPriority: "Main Priority",
        biggestChallenge: "Biggest Challenge",
        optimizationSpeed: "Optimization Speed",
        qualityGoal: "Quality and fewer defects",
        outputGoal: "Higher output volume",
        energyGoal: "Energy efficiency",
        defectsChallenge: "Defects and rework",
        failuresChallenge: "Machine failures",
        energyCostChallenge: "Energy cost",
        immediate: "Immediate action",
        weekly: "This week",
        strategic: "Long-term improvement",
        factoryInsightLayer: "Factory Insight Layer",
        productionAnalytics: "Production Analytics",
        outputMix: "Output Mix",
        productionBreakdown: "Production Breakdown",
        breakdownCopy: "Total output compared with accepted and defective units for the current cycle.",
        yieldDistribution: "Yield Distribution",
        qualityRatio: "Quality Ratio",
        qualityCopy: "Good and defective units represented with a centered yield view and clean segment balance.",
        goodYield: "Good Yield",
        goodYieldCopy: "Share of units cleared for release.",
        defectShare: "Defect Share",
        defectShareCopy: "Units flagged for review or rework.",
        operationalBehavior: "Operational Behavior",
        operationalTrends: "Operational Trends",
        trendsCopy: "Simulated changes in energy use, failures, and working hours across recent periods.",
        awaitingInput: "Awaiting input",
        synchronizing: "Synchronizing...",
        assemblyLine: "Assembly 04",
        smartSignal: "Smart Signal",
        goalSignal: "Goal Signal",
        noCriticalTitle: "No Critical Recommendations",
        noCriticalCopy: "Current telemetry is within expected operating thresholds. Continue monitoring for changes in output, quality, machine health, and power consumption.",
        waitingTitle: "Waiting For Telemetry Input",
        waitingCopy: "Generate telemetry to activate intelligent production recommendations for efficiency, quality, maintenance, energy behavior, and operating-hour balance.",
        demoLoaded: "Demo telemetry is active. The dashboard is ready for presentation.",
        restored: "Demo telemetry restored successfully.",
        generated: "Telemetry uplink generated successfully.",
        authGenerateError: "Authentication is required before generating telemetry.",
        authResetError: "Authentication is required before resetting the dashboard.",
        invalidNumbers: "Enter valid numeric values in all input fields.",
        negativeError: "Negative values are not allowed in the analytics inputs.",
        totalError: "Total Production must be greater than zero to generate telemetry ratios.",
        hoursError: "Working Hours must be greater than zero.",
        downtimeError: "Planned Downtime must be lower than Working Hours.",
        cycleTimeError: "Ideal Cycle Time must be greater than zero.",
        sumError: "Good Products plus Defective Products cannot exceed Total Production.",
        healthy: "Healthy",
        watch: "Watch",
        critical: "Critical",
        stable: "Stable",
        currentCycle: "Current cycle",
        units: "units",
        belowPeak: "below peak energy draw by the current period.",
        chartTotal: "Total",
        chartGood: "Good",
        chartDefective: "Defective",
        chartGoodProducts: "Good Products",
        chartDefectiveProducts: "Defective Products",
        chartEnergy: "Energy Use",
        chartFailures: "Failures",
        chartWorkingHours: "Working Hours",
        productionStates: "Production States",
        unitsProcessed: "Units Processed",
        quality: "QUALITY",
        goodYieldCaption: "Good yield",
        energyAxis: "Energy (kWh)",
        opsAxis: "Failures / Hours",
        period1: "Period 1",
        period2: "Period 2",
        period3: "Period 3",
        current: "Current"
    },
    ar: {
        htmlLang: "ar",
        toggleLabel: "English",
        lightMode: "ط§ظ„ظˆط¶ط¹ ط§ظ„ظپط§طھط­",
        darkMode: "ط§ظ„ظˆط¶ط¹ ط§ظ„ط¯ط§ظƒظ†",
        activeLight: "ظ†ط´ط·: ظپط§طھط­",
        activeDark: "ظ†ط´ط·: ط¯ط§ظƒظ†",
        authReady: "ظ†ط¸ط§ظ… ط§ظ„ط¯ط®ظˆظ„ ط¬ط§ظ‡ط²",
        secureAccess: "ط¯ط®ظˆظ„ ط¢ظ…ظ† ظ„ظ„ظ…طµظ†ط¹ / ط­ط³ط§ط¨ ظ…ط­ظ„ظٹ",
        accessTitleA: "ط§ظ„ظ…طµظ†ط¹ ط§ظ„ط°ظƒظٹ",
        accessTitleB: "ط¨ظˆط§ط¨ط© ط§ظ„ط¯ط®ظˆظ„",
        authDescription: "ط£ظ†ط´ط¦ ط­ط³ط§ط¨ظ‹ط§ ظ…ط­ظ„ظٹظ‹ط§ ط«ظ… ط³ط¬ظ‘ظ„ ط§ظ„ط¯ط®ظˆظ„ ظ„ط¯ط®ظˆظ„ ظ…ط±ظƒط² ظ‚ظٹط§ط¯ط© ط§ظ„ظ…طµظ†ط¹ ط§ظ„ط°ظƒظٹ. طھطھظ… ط§ظ„ظ…طµط§ط¯ظ‚ط© ط¨ط§ظ„ظƒط§ظ…ظ„ ط¯ط§ط®ظ„ ط§ظ„ظ…طھطµظپط­ ط¨ط§ط³طھط®ط¯ط§ظ… localStorage.",
        signup: "ط¥ظ†ط´ط§ط، ط­ط³ط§ط¨",
        login: "طھط³ط¬ظٹظ„ ط§ظ„ط¯ط®ظˆظ„",
        createAccountTitle: "ط¥ظ†ط´ط§ط، ط­ط³ط§ط¨ ظ…ط­ظ„ظٹ",
        createAccountCopy: "ط³ط¬ظ‘ظ„ ط§ظ„ط§ط³ظ… ظˆط§ظ„ط¨ط±ظٹط¯ ظˆظƒظ„ظ…ط© ط§ظ„ظ…ط±ظˆط± ظ„ط¥ظ†ط´ط§ط، ط¬ظ„ط³ط© ط¯ط§ط¦ظ…ط© ط¯ط§ط®ظ„ ط§ظ„ظ…طھطµظپط­.",
        resumeTitle: "ط§ط³طھظƒظ…ط§ظ„ ط§ظ„ط¬ظ„ط³ط©",
        resumeCopy: "ط³ط¬ظ‘ظ„ ط§ظ„ط¯ط®ظˆظ„ ط¨ظ†ظپط³ ط§ظ„ط¨ظٹط§ظ†ط§طھ ظ„ط§ط­ظ‚ظ‹ط§. طھط¸ظ„ ط§ظ„ط¬ظ„ط³ط© ظپط¹ط§ظ„ط© ط­طھظ‰ طھط³ط¬ظٹظ„ ط§ظ„ط®ط±ظˆط¬.",
        factoryAuth: "ظ…طµط§ط¯ظ‚ط© ط§ظ„ظ…طµظ†ط¹",
        accessCommand: "ط¯ط®ظˆظ„ ظ…ط±ظƒط² ط§ظ„ظ‚ظٹط§ط¯ط©",
        authCardCopy: "ط£ظ†ط´ط¦ ط­ط³ط§ط¨ظ‹ط§ ط£ظˆ ط³ط¬ظ‘ظ„ ط§ظ„ط¯ط®ظˆظ„ ظ„ط¨ط¯ط، ط§ظ„ظˆطµظˆظ„ ط¥ظ„ظ‰ ط¨ظٹط¦ط© ط§ظ„ط¥ظ†طھط§ط¬.",
        email: "ط§ظ„ط¨ط±ظٹط¯ ط§ظ„ط¥ظ„ظƒطھط±ظˆظ†ظٹ",
        password: "ظƒظ„ظ…ط© ط§ظ„ظ…ط±ظˆط±",
        fullName: "ط§ظ„ط§ط³ظ… ط§ظ„ظƒط§ظ…ظ„",
        loginHint: "ط³ط¬ظ‘ظ„ ط§ظ„ط¯ط®ظˆظ„ ط¨ط­ط³ط§ط¨ ظ…ظˆط¬ظˆط¯ ظ„ظ„ظ…طھط§ط¨ط¹ط©.",
        signupHint: "ط£ظ†ط´ط¦ ط­ط³ط§ط¨ظ‹ط§ ظ„ظپطھط­ طھط¬ط±ط¨ط© ظ„ظˆط­ط© ط§ظ„طھط­ظƒظ….",
        createAccountButton: "ط¥ظ†ط´ط§ط، ط§ظ„ط­ط³ط§ط¨",
        commandPlatform: "ظ…ظ†طµط© ط§ظ„ظ‚ظٹط§ط¯ط©",
        home: "ط§ظ„ط±ط¦ظٹط³ظٹط©",
        dashboard: "ظ„ظˆط­ط© ط§ظ„طھط­ظƒظ…",
        analytics: "ط§ظ„طھط­ظ„ظٹظ„ط§طھ",
        logout: "ط®ط±ظˆط¬",
        session: "ط§ظ„ط¬ظ„ط³ط©",
        guest: "ط²ط§ط¦ط±",
        systemOnline: "ط§ظ„ظ†ط¸ط§ظ… ظ…طھطµظ„",
        industrialNetwork: "ط°ظƒط§ط، طµظ†ط§ط¹ظٹ / ط´ط¨ظƒط© ط§ظ„ظ…طµظ†ط¹",
        heroTitleA: "ط§ظ„ظ…طµظ†ط¹ ط§ظ„ط°ظƒظٹ",
        heroTitleB: "ظ…ط±ظƒط² ط§ظ„ظ‚ظٹط§ط¯ط©",
        heroCopy: "ظˆط§ط¬ظ‡ط© طھط´ط؛ظٹظ„ ظ…طھظ‚ط¯ظ…ط© ظ„ظ„طھط­ظƒظ… ظپظٹ ط§ظ„ط¥ظ†طھط§ط¬ ظˆظ…ط±ط§ظ‚ط¨ط© ط§ظ„ط£ط¯ط§ط، ظˆطھط­ظ„ظٹظ„ ط§ظ„ط¬ظˆط¯ط© ظˆطھظ‚ط¯ظٹظ… طھظˆطµظٹط§طھ ط°ظƒظٹط© ط¯ط§ط®ظ„ ظ…ط³ط§ط­ط© ظ‚ظٹط§ط¯ط© ظˆط§ط­ط¯ط©.",
        enterDashboard: "ط¯ط®ظˆظ„ ظ„ظˆط­ط© ط§ظ„طھط­ظƒظ…",
        viewAnalytics: "ط¹ط±ط¶ ط§ظ„طھط­ظ„ظٹظ„ط§طھ",
        liveTelemetry: "ط§ظ„ظ‚ظٹط§ط³ط§طھ ط§ظ„ط­ظٹط©",
        networkUptime: "ط§ط³طھظ‚ط±ط§ط± ط§ظ„ط´ط¨ظƒط©",
        primaryLine: "ط®ط· ط§ظ„ط¥ظ†طھط§ط¬ ط§ظ„ط±ط¦ظٹط³ظٹ",
        analyticsState: "ط­ط§ظ„ط© ط§ظ„طھط­ظ„ظٹظ„ط§طھ",
        signedIn: "طھظ… ط§ظ„ط¯ط®ظˆظ„ ط¨ط§ط³ظ…",
        themeMode: "ظˆط¶ط¹ ط§ظ„ظˆط§ط¬ظ‡ط©",
        inputLayer: "ط·ط¨ظ‚ط© ط¥ط¯ط®ط§ظ„ ط§ظ„ظ‚ظٹط§ط³ط§طھ",
        inputParameters: "ظ…ط¯ط®ظ„ط§طھ ط§ظ„طھط´ط؛ظٹظ„",
        systemConfig: "ط¥ط¹ط¯ط§ط¯ط§طھ ط§ظ„ظ†ط¸ط§ظ…",
        systemConfigCopy: "ط¹ط¯ظ‘ظ„ ظ‚ظٹظ… ط§ظ„ط¥ظ†طھط§ط¬ ظˆط§ط³طھظ‡ظ„ط§ظƒ ط§ظ„ظ…ظˆط§ط±ط¯ ظ„ظ„ظ…ط­ط§ظƒط§ط©.",
        demoStatus: "طھظ… طھط­ظ…ظٹظ„ ط¨ظٹط§ظ†ط§طھ طھط¬ط±ظٹط¨ظٹط©. ط¹ط¯ظ‘ظ„ ط§ظ„ظ‚ظٹظ… ط£ظˆ ط£ظ†ط´ط¦ طھط¯ظپظ‚ظ‹ط§ ط¬ط¯ظٹط¯ظ‹ط§.",
        accessRequired: "ظٹظ„ط²ظ… طھط³ط¬ظٹظ„ ط§ظ„ط¯ط®ظˆظ„ ظ‚ط¨ظ„ ط§ط³طھط®ط¯ط§ظ… ظ„ظˆط­ط© ط§ظ„طھط­ظƒظ….",
        accessActive: "ط§ظ„ط¬ظ„ط³ط© ظپط¹ط§ظ„ط©. ط£ط¯ظˆط§طھ ظ„ظˆط­ط© ط§ظ„طھط­ظƒظ… ظ…طھط§ط­ط© ط¨ط§ظ„ظƒط§ظ…ظ„.",
        totalProduction: "ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط¥ظ†طھط§ط¬",
        totalProductionUnits: "ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط¥ظ†طھط§ط¬ (ظˆط­ط¯ط©)",
        workingHours: "ط³ط§ط¹ط§طھ ط§ظ„ط¹ظ…ظ„",
        workingHoursH: "ط³ط§ط¹ط§طھ ط§ظ„ط¹ظ…ظ„ (ط³ط§ط¹ط©)",
        goodProducts: "ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط©",
        goodProductsUnits: "ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط© (ظˆط­ط¯ط©)",
        defectiveProducts: "ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ظ…ط¹ظٹط¨ط©",
        defectiveProductsUnits: "ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ظ…ط¹ظٹط¨ط© (ظˆط­ط¯ط©)",
        machineFailures: "ط£ط¹ط·ط§ظ„ ط§ظ„ظ…ط§ظƒظٹظ†ط§طھ",
        machineFailuresCount: "ط£ط¹ط·ط§ظ„ ط§ظ„ظ…ط§ظƒظٹظ†ط§طھ (ط¹ط¯ط¯)",
        energyConsumption: "ط§ط³طھظ‡ظ„ط§ظƒ ط§ظ„ط·ط§ظ‚ط© (ظƒ.ظˆ.ط³)",
        plannedDowntime: "ط§ظ„طھظˆظ‚ظپ ط§ظ„ظ…ط®ط·ط·",
        plannedDowntimeH: "ط§ظ„طھظˆظ‚ظپ ط§ظ„ظ…ط®ط·ط· (ط³ط§ط¹ط©)",
        idealCycleTime: "ط²ظ…ظ† ط§ظ„ط¯ظˆط±ط© ط§ظ„ظ…ط«ط§ظ„ظٹ",
        idealCycleTimeSec: "ط²ظ…ظ† ط§ظ„ط¯ظˆط±ط© ط§ظ„ظ…ط«ط§ظ„ظٹ (ط«ط§ظ†ظٹط©/ظˆط­ط¯ط©)",
        oee: "ظ…ط¤ط´ط± OEE",
        availability: "ط§ظ„ط¥طھط§ط­ط©",
        performance: "ط§ظ„ط£ط¯ط§ط،",
        qualityRate: "ظ…ط¹ط¯ظ„ ط§ظ„ط¬ظˆط¯ط©",
        energyWaste: "ظ‡ط¯ط± ط§ظ„ط·ط§ظ‚ط©",
        wasteCost: "طھظƒظ„ظپط© ط§ظ„ظ‡ط¯ط±",
        mtbf: "MTBF",
        mttr: "MTTR",
        generateTelemetry: "طھظˆظ„ظٹط¯ ط§ظ„ظ‚ظٹط§ط³ط§طھ",
        restoreDefaults: "ط§ط³طھط±ط¬ط§ط¹ ط§ظ„ط¨ظٹط§ظ†ط§طھ ط§ظ„ط§ظپطھط±ط§ط¶ظٹط©",
        liveMonitoring: "ط§ظ„ظ…ط±ط§ظ‚ط¨ط© ط§ظ„ط­ظٹط©",
        dataStreamActive: "طھط¯ظپظ‚ ط§ظ„ط¨ظٹط§ظ†ط§طھ ظ†ط´ط·",
        adaptiveGuidance: "ط¥ط±ط´ط§ط¯ ط°ظƒظٹ",
        smartRecommendations: "ط§ظ„طھظˆطµظٹط§طھ ط§ظ„ط°ظƒظٹط©",
        goalProfile: "طھط¯ظپظ‚ ظ…ط³طھط´ط§ط± ط§ظ„ط°ظƒط§ط،",
        personalize: "ط£ط¬ط¨ ظ‚ط¨ظ„ ط§ظ„طھظˆطµظٹط§طھ",
        goalCopy: "ط¨ط¹ط¯ طھظˆظ„ظٹط¯ ط§ظ„ظ‚ظٹط§ط³ط§طھطŒ ط£ط¬ط¨ ط¹ظ† ط«ظ„ط§ط«ط© ط£ط³ط¦ظ„ط© ط¨ط£ط³ظ„ظˆط¨ ظ…ط­ط§ط¯ط«ط© ظ„طھط®طµظٹطµ ط§ظ„طھظˆطµظٹط§طھ.",
        profileReady: "ط¬ط§ظ‡ط²",
        advisorIdle: "ط§ط¶ط؛ط· طھظˆظ„ظٹط¯ ط§ظ„ظ‚ظٹط§ط³ط§طھ ظ„ط¨ط¯ط، ط£ط³ط¦ظ„ط© ط§ظ„ظ…ط³طھط´ط§ط±.",
        advisorProgressReady: "ط¬ط§ظ‡ط²",
        advisorProgress: "ط§ظ„ط³ط¤ط§ظ„ {current} ظ…ظ† {total}",
        advisorLoading: "ط¬ط§ط± طھط­ظ„ظٹظ„ ط§ظ„ظ‚ظٹط§ط³ط§طھ ظˆط§ظ„ط¥ط¬ط§ط¨ط§طھ...",
        advisorQuestion1: "ظ…ط§ ظ‡ظٹ ط£ظˆظ„ظˆظٹط© ط§ظ„ط¥ظ†طھط§ط¬ ط§ظ„ط£ط³ط§ط³ظٹط© ط§ظ„ط¢ظ†طں",
        advisorQ1Output: "ًںڑ€ ط²ظٹط§ط¯ط© ط­ط¬ظ… ط§ظ„ط¥ظ†طھط§ط¬",
        advisorQ1Quality: "âœ… طھط­ط³ظٹظ† ط¬ظˆط¯ط© ط§ظ„ظ…ظ†طھط¬",
        advisorQ1Energy: "âڑ، طھظ‚ظ„ظٹظ„ ط§ط³طھظ‡ظ„ط§ظƒ ط§ظ„ط·ط§ظ‚ط©",
        advisorQ1Failures: "ًں”§ طھظ‚ظ„ظٹظ„ ط£ط¹ط·ط§ظ„ ط§ظ„ظ…ط§ظƒظٹظ†ط§طھ",
        advisorQuestion2: "ظ…ط§ ظ‡ظˆ ط£ظƒط¨ط± طھط­ط¯ظٹ طھط´ط؛ظٹظ„ظٹ ط§ظ„ظٹظˆظ…طں",
        advisorQ2Defects: "ًں“‰ ط§ط±طھظپط§ط¹ ظ…ط¹ط¯ظ„ ط§ظ„ط¹ظٹظˆط¨",
        advisorQ2Energy: "ًں’¸ ط§ط±طھظپط§ط¹ طھظƒظ„ظپط© ط§ظ„ط·ط§ظ‚ط©",
        advisorQ2Downtime: "âڈ±ï¸ڈ طھظˆظ‚ظپ ط§ظ„ظ…ط§ظƒظٹظ†ط§طھ",
        advisorQ2Labor: "ًں‘· ظƒظپط§ط،ط© ط§ظ„ط¹ظ…ط§ظ„ط©",
        advisorQuestion3: "ظ…ط§ ط³ط±ط¹ط© ط§ظ„ظ†طھط§ط¦ط¬ ط§ظ„ظ…ط·ظ„ظˆط¨ط©طں",
        advisorQ3Week: "ًں“… ظ‡ط°ط§ ط§ظ„ط£ط³ط¨ظˆط¹",
        advisorQ3Month: "ًں“† ظ‡ط°ط§ ط§ظ„ط´ظ‡ط±",
        advisorQ3Quarter: "ًں—“ï¸ڈ ط§ظ„ط±ط¨ط¹ ط§ظ„ظ‚ط§ط¯ظ…",
        advisorQ3Ongoing: "ًں”„ طھط­ط³ظٹظ† ظ…ط³طھظ…ط±",
        recommendationsReady: "ط§ظ„طھظˆطµظٹط§طھ ط¬ط§ظ‡ط²ط©",
        recommendationCardEyebrow: "طھظˆطµظٹط© ط°ظƒظٹط©",
        mainPriority: "ط§ظ„ط£ظˆظ„ظˆظٹط© ط§ظ„ط£ط³ط§ط³ظٹط©",
        biggestChallenge: "ط£ظƒط¨ط± طھط­ط¯ظٹ",
        optimizationSpeed: "ط³ط±ط¹ط© ط§ظ„طھط­ط³ظٹظ†",
        qualityGoal: "ط§ظ„ط¬ظˆط¯ط© ظˆطھظ‚ظ„ظٹظ„ ط§ظ„ط¹ظٹظˆط¨",
        outputGoal: "ط²ظٹط§ط¯ط© ط­ط¬ظ… ط§ظ„ط¥ظ†طھط§ط¬",
        energyGoal: "ظƒظپط§ط،ط© ط§ط³طھظ‡ظ„ط§ظƒ ط§ظ„ط·ط§ظ‚ط©",
        defectsChallenge: "ط§ظ„ط¹ظٹظˆط¨ ظˆط¥ط¹ط§ط¯ط© ط§ظ„طھط´ط؛ظٹظ„",
        failuresChallenge: "ط£ط¹ط·ط§ظ„ ط§ظ„ظ…ط§ظƒظٹظ†ط§طھ",
        energyCostChallenge: "طھظƒظ„ظپط© ط§ظ„ط·ط§ظ‚ط©",
        immediate: "ط¥ط¬ط±ط§ط، ظپظˆط±ظٹ",
        weekly: "ط®ظ„ط§ظ„ ظ‡ط°ط§ ط§ظ„ط£ط³ط¨ظˆط¹",
        strategic: "طھط­ط³ظٹظ† ط·ظˆظٹظ„ ط§ظ„ظ…ط¯ظ‰",
        factoryInsightLayer: "ط·ط¨ظ‚ط© ط±ط¤ظ‰ ط§ظ„ظ…طµظ†ط¹",
        productionAnalytics: "طھط­ظ„ظٹظ„ط§طھ ط§ظ„ط¥ظ†طھط§ط¬",
        outputMix: "ظ…ط²ظٹط¬ ط§ظ„ظ…ط®ط±ط¬ط§طھ",
        productionBreakdown: "طھظپطµظٹظ„ ط§ظ„ط¥ظ†طھط§ط¬",
        breakdownCopy: "ظ…ظ‚ط§ط±ظ†ط© ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط¥ظ†طھط§ط¬ ط¨ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„ط¬ظٹط¯ط© ظˆط§ظ„ظ…ط¹ظٹط¨ط© ظ„ظ„ط¯ظˆط±ط© ط§ظ„ط­ط§ظ„ظٹط©.",
        yieldDistribution: "طھظˆط²ظٹط¹ ط§ظ„ط¬ظˆط¯ط©",
        qualityRatio: "ظ†ط³ط¨ط© ط§ظ„ط¬ظˆط¯ط©",
        qualityCopy: "طھظ…ط«ظٹظ„ ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط© ظˆط§ظ„ظ…ط¹ظٹط¨ط© ط¨ط´ظƒظ„ ظˆط§ط¶ط­ ظˆظ…طھظˆط§ط²ظ†.",
        goodYield: "ط§ظ„ط¹ط§ط¦ط¯ ط§ظ„ط¬ظٹط¯",
        goodYieldCopy: "ظ†ط³ط¨ط© ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„طµط§ظ„ط­ط© ظ„ظ„ط¥ط·ظ„ط§ظ‚.",
        defectShare: "ظ†ط³ط¨ط© ط§ظ„ط¹ظٹظˆط¨",
        defectShareCopy: "ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„طھظٹ طھط­طھط§ط¬ ظ…ط±ط§ط¬ط¹ط© ط£ظˆ ط¥ط¹ط§ط¯ط© ط¹ظ…ظ„.",
        operationalBehavior: "ط§ظ„ط³ظ„ظˆظƒ ط§ظ„طھط´ط؛ظٹظ„ظٹ",
        operationalTrends: "ط§طھط¬ط§ظ‡ط§طھ ط§ظ„طھط´ط؛ظٹظ„",
        trendsCopy: "طھط؛ظٹط±ط§طھ ظ…ط­ط§ظƒط§ط© ظ„ط§ط³طھظ‡ظ„ط§ظƒ ط§ظ„ط·ط§ظ‚ط© ظˆط§ظ„ط£ط¹ط·ط§ظ„ ظˆط³ط§ط¹ط§طھ ط§ظ„ط¹ظ…ظ„ ط¹ط¨ط± ظپطھط±ط§طھ ط­ط¯ظٹط«ط©.",
        awaitingInput: "ظپظٹ ط§ظ†طھط¸ط§ط± ط§ظ„ط¨ظٹط§ظ†ط§طھ",
        synchronizing: "ط¬ط§ط± ط§ظ„ظ…ط²ط§ظ…ظ†ط©...",
        assemblyLine: "ط®ط· ط§ظ„طھط¬ظ…ظٹط¹ 04",
        smartSignal: "ط¥ط´ط§ط±ط© ط°ظƒظٹط©",
        goalSignal: "ط¥ط´ط§ط±ط© ط§ظ„ظ‡ط¯ظپ",
        noCriticalTitle: "ظ„ط§ طھظˆط¬ط¯ طھظˆطµظٹط§طھ ط­ط±ط¬ط©",
        noCriticalCopy: "ط§ظ„ظ‚ظٹط§ط³ط§طھ ط§ظ„ط­ط§ظ„ظٹط© ط¶ظ…ظ† ط§ظ„ط­ط¯ظˆط¯ ط§ظ„ظ…طھظˆظ‚ط¹ط©. ط§ط³طھظ…ط± ظپظٹ ظ…طھط§ط¨ط¹ط© ط§ظ„ط¥ظ†طھط§ط¬ ظˆط§ظ„ط¬ظˆط¯ط© ظˆطµط­ط© ط§ظ„ظ…ط§ظƒظٹظ†ط§طھ ظˆط§ظ„ط·ط§ظ‚ط©.",
        waitingTitle: "ظپظٹ ط§ظ†طھط¸ط§ط± ط¥ط¯ط®ط§ظ„ ط§ظ„ظ‚ظٹط§ط³ط§طھ",
        waitingCopy: "ظˆظ„ظ‘ط¯ ط§ظ„ظ‚ظٹط§ط³ط§طھ ظ„طھظپط¹ظٹظ„ طھظˆطµظٹط§طھ ط§ظ„ط¥ظ†طھط§ط¬ ظˆط§ظ„ط¬ظˆط¯ط© ظˆط§ظ„طµظٹط§ظ†ط© ظˆط§ظ„ط·ط§ظ‚ط© ظˆط³ط§ط¹ط§طھ ط§ظ„طھط´ط؛ظٹظ„.",
        demoLoaded: "ط§ظ„ط¨ظٹط§ظ†ط§طھ ط§ظ„طھط¬ط±ظٹط¨ظٹط© ظ†ط´ط·ط©. ظ„ظˆط­ط© ط§ظ„طھط­ظƒظ… ط¬ط§ظ‡ط²ط© ظ„ظ„ط¹ط±ط¶.",
        restored: "طھظ… ط§ط³طھط±ط¬ط§ط¹ ط§ظ„ط¨ظٹط§ظ†ط§طھ ط§ظ„طھط¬ط±ظٹط¨ظٹط© ط¨ظ†ط¬ط§ط­.",
        generated: "طھظ… طھظˆظ„ظٹط¯ طھط¯ظپظ‚ ط§ظ„ظ‚ظٹط§ط³ط§طھ ط¨ظ†ط¬ط§ط­.",
        authGenerateError: "ظٹظ„ط²ظ… طھط³ط¬ظٹظ„ ط§ظ„ط¯ط®ظˆظ„ ظ‚ط¨ظ„ طھظˆظ„ظٹط¯ ط§ظ„ظ‚ظٹط§ط³ط§طھ.",
        authResetError: "ظٹظ„ط²ظ… طھط³ط¬ظٹظ„ ط§ظ„ط¯ط®ظˆظ„ ظ‚ط¨ظ„ ط¥ط¹ط§ط¯ط© ط¶ط¨ط· ظ„ظˆط­ط© ط§ظ„طھط­ظƒظ….",
        invalidNumbers: "ط£ط¯ط®ظ„ ط£ط±ظ‚ط§ظ…ظ‹ط§ طµط­ظٹط­ط© ظپظٹ ظƒظ„ ط§ظ„ط­ظ‚ظˆظ„.",
        negativeError: "ط§ظ„ظ‚ظٹظ… ط§ظ„ط³ط§ظ„ط¨ط© ط؛ظٹط± ظ…ط³ظ…ظˆط­ ط¨ظ‡ط§.",
        totalError: "ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط¥ظ†طھط§ط¬ ظٹط¬ط¨ ط£ظ† ظٹظƒظˆظ† ط£ظƒط¨ط± ظ…ظ† طµظپط± ظ„ط­ط³ط§ط¨ ط§ظ„ظ†ط³ط¨.",
        hoursError: "ط³ط§ط¹ط§طھ ط§ظ„ط¹ظ…ظ„ ظٹط¬ط¨ ط£ظ† طھظƒظˆظ† ط£ظƒط¨ط± ظ…ظ† طµظپط±.",
        downtimeError: "ط§ظ„طھظˆظ‚ظپ ط§ظ„ظ…ط®ط·ط· ظٹط¬ط¨ ط£ظ† ظٹظƒظˆظ† ط£ظ‚ظ„ ظ…ظ† ط³ط§ط¹ط§طھ ط§ظ„ط¹ظ…ظ„.",
        cycleTimeError: "ط²ظ…ظ† ط§ظ„ط¯ظˆط±ط© ط§ظ„ظ…ط«ط§ظ„ظٹ ظٹط¬ط¨ ط£ظ† ظٹظƒظˆظ† ط£ظƒط¨ط± ظ…ظ† طµظپط±.",
        sumError: "ظ…ط¬ظ…ظˆط¹ ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط© ظˆط§ظ„ظ…ط¹ظٹط¨ط© ظ„ط§ ظٹظ…ظƒظ† ط£ظ† ظٹطھط¬ط§ظˆط² ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط¥ظ†طھط§ط¬.",
        healthy: "ط¬ظٹط¯",
        watch: "ظ…ط±ط§ظ‚ط¨ط©",
        critical: "ط­ط±ط¬",
        stable: "ظ…ط³طھظ‚ط±",
        currentCycle: "ط§ظ„ط¯ظˆط±ط© ط§ظ„ط­ط§ظ„ظٹط©",
        units: "ظˆط­ط¯ط©",
        belowPeak: "ط£ظ‚ظ„ ظ…ظ† ط£ط¹ظ„ظ‰ ط§ط³طھظ‡ظ„ط§ظƒ ط·ط§ظ‚ط© ظپظٹ ط§ظ„ظپطھط±ط© ط§ظ„ط­ط§ظ„ظٹط©.",
        chartTotal: "ط§ظ„ط¥ط¬ظ…ط§ظ„ظٹ",
        chartGood: "ط§ظ„ط¬ظٹط¯",
        chartDefective: "ط§ظ„ظ…ط¹ظٹط¨",
        chartGoodProducts: "ظ…ظ†طھط¬ط§طھ ط¬ظٹط¯ط©",
        chartDefectiveProducts: "ظ…ظ†طھط¬ط§طھ ظ…ط¹ظٹط¨ط©",
        chartEnergy: "ط§ط³طھظ‡ظ„ط§ظƒ ط§ظ„ط·ط§ظ‚ط©",
        chartFailures: "ط§ظ„ط£ط¹ط·ط§ظ„",
        chartWorkingHours: "ط³ط§ط¹ط§طھ ط§ظ„ط¹ظ…ظ„",
        productionStates: "ط­ط§ظ„ط§طھ ط§ظ„ط¥ظ†طھط§ط¬",
        unitsProcessed: "ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„ظ…ط¹ط§ظ„ط¬ط©",
        quality: "ط§ظ„ط¬ظˆط¯ط©",
        goodYieldCaption: "ط¹ط§ط¦ط¯ ط¬ظٹط¯",
        energyAxis: "ط§ظ„ط·ط§ظ‚ط© (ظƒ.ظˆ.ط³)",
        opsAxis: "ط§ظ„ط£ط¹ط·ط§ظ„ / ط§ظ„ط³ط§ط¹ط§طھ",
        period1: "ط§ظ„ظپطھط±ط© 1",
        period2: "ط§ظ„ظپطھط±ط© 2",
        period3: "ط§ظ„ظپطھط±ط© 3",
        current: "ط§ظ„ط­ط§ظ„ظٹ"
    }
};

const centerTextPlugin = {
    id: "centerTextPlugin",
    afterDraw(chart, args, options) {
        if (chart.config.type !== "doughnut" || !chart.getDatasetMeta(0)?.data?.length) {
            return;
        }

        const centerPoint = chart.getDatasetMeta(0).data[0];

        if (!centerPoint) {
            return;
        }

        const { ctx } = chart;
        ctx.save();
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = options.labelColor;
        ctx.font = options.labelFont;
        ctx.fillText(options.labelText, centerPoint.x, centerPoint.y - 18);
        ctx.fillStyle = options.valueColor;
        ctx.font = options.valueFont;
        ctx.fillText(options.valueText, centerPoint.x, centerPoint.y + 6);
        ctx.fillStyle = options.captionColor;
        ctx.font = options.captionFont;
        ctx.fillText(options.captionText, centerPoint.x, centerPoint.y + 30);
        ctx.restore();
    }
};

Chart.register(centerTextPlugin);

document.addEventListener("DOMContentLoaded", initializeApp);

function initializeApp() {
    initializeAnimatedBackground();
    initializeTheme();
    repairLocalizedContent();
    initializeLanguage();
    configureChartDefaults();
    bindAuthControls();
    bindInputControls();
    bindGeminiSummaryControls();
    bindGoalQuestionnaire();
    bindScrollActions();
    bindChartSizing();
    bindMetricPopupControls();
    bindInputDetailButtons();
    populateInputs(currentDashboardData);
    renderLegends();
    updateDashboard(currentDashboardData, true);
    setFixedStatusPills();
    restoreAuthState();

    window.addEventListener("resize", () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(scheduleChartRefresh, 140);
    });
}

function initializeAnimatedBackground() {
    if (!industrialBackgroundCanvas) {
        return;
    }

    const ctx = industrialBackgroundCanvas.getContext("2d");
    const particleCount = 80;
    const connectionDistance = 120;
    const streamChars = "01.%$hkW";
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let particles = [];
    let circuits = [];
    let circuitNodes = [];
    let dataStreams = [];
    let lastTime = performance.now();

    function resizeBackgroundCanvas() {
        pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        industrialBackgroundCanvas.width = Math.floor(width * pixelRatio);
        industrialBackgroundCanvas.height = Math.floor(height * pixelRatio);
        industrialBackgroundCanvas.style.width = `${width}px`;
        industrialBackgroundCanvas.style.height = `${height}px`;
        ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        particles = createParticles(width, height, particleCount);
        circuits = createCircuitPaths(width, height);
        circuitNodes = createCircuitNodes(width, height);
        dataStreams = createDataStreams(width, height, streamChars);
    }

    function drawFrame(now) {
        const deltaSeconds = Math.min((now - lastTime) / 1000, 0.05);
        const palette = getBackgroundPalette();
        lastTime = now;
        ctx.clearRect(0, 0, width, height);

        drawCircuitLayer(ctx, circuits, circuitNodes, now, palette);
        updateAndDrawParticles(ctx, particles, width, height, deltaSeconds, connectionDistance, palette);
        updateAndDrawDataStreams(ctx, dataStreams, streamChars, width, height, deltaSeconds, palette);

        requestAnimationFrame(drawFrame);
    }

    resizeBackgroundCanvas();
    window.addEventListener("resize", resizeBackgroundCanvas);
    requestAnimationFrame(drawFrame);
}

function createParticles(width, height, count) {
    return Array.from({ length: count }, () => {
        const speed = randomBetween(8, 26);
        const angle = randomBetween(0, Math.PI * 2);

        return {
            x: Math.random() * width,
            y: Math.random() * height,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            radius: randomBetween(0.5, 2.5),
            opacity: randomBetween(0.2, 0.8),
            colorIndex: Math.random() > 0.5 ? 0 : 1
        };
    });
}

function getBackgroundPalette() {
    const isLightTheme = document.documentElement.dataset.theme === "light";

    if (isLightTheme) {
        return {
            particles: ["#1d4ed8", "#0891b2"],
            connectionRgb: "37, 99, 235",
            circuitRgb: "14, 116, 144",
            circuitShadow: "rgba(14, 116, 144, 0.26)",
            nodeShadow: "rgba(37, 99, 235, 0.32)",
            particleOpacityBoost: 0.24,
            lineOpacityBoost: 0.18,
            streamAlpha: 0.28
        };
    }

    return {
        particles: ["#4dd9ac", "#38bdf8"],
        connectionRgb: "77, 217, 172",
        circuitRgb: "77, 217, 172",
        circuitShadow: "rgba(77, 217, 172, 0.16)",
        nodeShadow: "rgba(77, 217, 172, 0.32)",
        particleOpacityBoost: 0,
        lineOpacityBoost: 0,
        streamAlpha: 0.15
    };
}

function updateAndDrawParticles(ctx, particles, width, height, deltaSeconds, connectionDistance, palette) {
    ctx.save();

    particles.forEach((particle) => {
        particle.x += particle.vx * deltaSeconds;
        particle.y += particle.vy * deltaSeconds;

        if (particle.x <= 0 || particle.x >= width) {
            particle.vx *= -1;
            particle.x = clamp(particle.x, 0, width);
        }

        if (particle.y <= 0 || particle.y >= height) {
            particle.vy *= -1;
            particle.y = clamp(particle.y, 0, height);
        }
    });

    for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
            const first = particles[i];
            const second = particles[j];
            const dx = first.x - second.x;
            const dy = first.y - second.y;
            const distance = Math.hypot(dx, dy);

            if (distance < connectionDistance) {
                const lineOpacity = (1 - distance / connectionDistance) * (0.22 + palette.lineOpacityBoost);
                ctx.strokeStyle = `rgba(${palette.connectionRgb}, ${lineOpacity})`;
                ctx.lineWidth = 0.7;
                ctx.beginPath();
                ctx.moveTo(first.x, first.y);
                ctx.lineTo(second.x, second.y);
                ctx.stroke();
            }
        }
    }

    particles.forEach((particle) => {
        ctx.globalAlpha = Math.min(1, particle.opacity + palette.particleOpacityBoost);
        ctx.fillStyle = palette.particles[particle.colorIndex];
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.restore();
}

function createCircuitPaths(width, height) {
    const pathCount = 9;

    return Array.from({ length: pathCount }, (_, index) => {
        const startX = randomBetween(width * 0.04, width * 0.92);
        const startY = randomBetween(height * 0.08, height * 0.88);
        const segmentCount = Math.floor(randomBetween(4, 8));
        const points = [{ x: startX, y: startY }];
        let currentX = startX;
        let currentY = startY;

        for (let i = 0; i < segmentCount; i += 1) {
            const horizontal = i % 2 === 0;
            const distance = randomBetween(50, 180) * (Math.random() > 0.5 ? 1 : -1);

            if (horizontal) {
                currentX = clamp(currentX + distance, 20, width - 20);
            } else {
                currentY = clamp(currentY + distance, 20, height - 20);
            }

            points.push({ x: currentX, y: currentY });
        }

        return {
            points,
            phase: index * 0.55,
            glowSpeed: randomBetween(0.00045, 0.0009)
        };
    });
}

function createCircuitNodes(width, height) {
    const nodeCount = Math.floor(randomBetween(15, 21));

    return Array.from({ length: nodeCount }, () => ({
        x: randomBetween(width * 0.04, width * 0.96),
        y: randomBetween(height * 0.06, height * 0.94),
        size: randomBetween(3, 7),
        square: Math.random() > 0.5,
        pulseSpeed: randomBetween(0.0016, 0.0032),
        phase: randomBetween(0, Math.PI * 2)
    }));
}

function drawCircuitLayer(ctx, circuits, circuitNodes, now, palette) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    circuits.forEach((circuit) => {
        const pulse = 0.09 + Math.sin(now * circuit.glowSpeed + circuit.phase) * 0.045;
        ctx.strokeStyle = `rgba(${palette.circuitRgb}, ${pulse})`;
        ctx.shadowColor = palette.circuitShadow;
        ctx.shadowBlur = 10;
        ctx.lineWidth = 1;
        ctx.beginPath();
        circuit.points.forEach((point, index) => {
            if (index === 0) {
                ctx.moveTo(point.x, point.y);
            } else {
                ctx.lineTo(point.x, point.y);
            }
        });
        ctx.stroke();
    });

    circuitNodes.forEach((node) => {
        const pulse = 0.12 + ((Math.sin(now * node.pulseSpeed + node.phase) + 1) / 2) * 0.26;
        ctx.fillStyle = `rgba(${palette.circuitRgb}, ${pulse})`;
        ctx.shadowColor = palette.nodeShadow;
        ctx.shadowBlur = 12;

        if (node.square) {
            ctx.fillRect(node.x - node.size / 2, node.y - node.size / 2, node.size, node.size);
        } else {
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.size / 2, 0, Math.PI * 2);
            ctx.fill();
        }
    });

    ctx.restore();
}

function createDataStreams(width, height, chars) {
    const streamCount = Math.floor(randomBetween(5, 9));

    return Array.from({ length: streamCount }, () => ({
        x: randomBetween(width * 0.02, width * 0.98),
        y: randomBetween(-height, height),
        speed: randomBetween(20, 60),
        gap: randomBetween(15, 22),
        length: Math.floor(randomBetween(12, 28)),
        chars: Array.from({ length: 32 }, () => chars[Math.floor(Math.random() * chars.length)])
    }));
}

function updateAndDrawDataStreams(ctx, streams, chars, width, height, deltaSeconds, palette) {
    ctx.save();
    ctx.font = "11px IBM Plex Mono, Consolas, monospace";
    ctx.fillStyle = `rgba(${palette.circuitRgb}, ${palette.streamAlpha})`;

    streams.forEach((stream) => {
        stream.y += stream.speed * deltaSeconds;

        if (stream.y - stream.length * stream.gap > height) {
            stream.y = randomBetween(-height * 0.7, -60);
            stream.x = randomBetween(width * 0.02, width * 0.98);
            stream.speed = randomBetween(20, 60);
            stream.chars = stream.chars.map(() => chars[Math.floor(Math.random() * chars.length)]);
        }

        for (let i = 0; i < stream.length; i += 1) {
            const charY = stream.y - i * stream.gap;

            if (charY >= -20 && charY <= height + 20) {
                const alpha = Math.max(0.06, palette.streamAlpha * (1 - i / stream.length));
                ctx.fillStyle = `rgba(${palette.circuitRgb}, ${alpha})`;
                ctx.fillText(stream.chars[i % stream.chars.length], stream.x, charY);
            }
        }
    });

    ctx.restore();
}

function initializeTheme() {
    const savedTheme = localStorage.getItem(STORAGE_THEME_KEY);
    applyTheme(savedTheme || "dark", true);

    themeToggleButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
            applyTheme(nextTheme, false);
        });
    });
}

function applyTheme(theme, skipSave) {
    const t = getText();
    document.documentElement.dataset.theme = theme;
    document.body.classList.toggle("theme-light", theme === "light");
    document.body.classList.toggle("theme-dark", theme !== "light");
    heroThemeState.textContent = theme === "light" ? t.lightMode : t.darkMode;
    themeToggleButtons.forEach((button) => {
        button.querySelector(".theme-toggle__sun").textContent = theme === "light" ? t.darkMode : t.lightMode;
        button.querySelector(".theme-toggle__moon").textContent = theme === "light" ? t.activeLight : t.activeDark;
    });

    if (!skipSave) {
        localStorage.setItem(STORAGE_THEME_KEY, theme);
    }

    configureChartDefaults();

    if (currentMetrics) {
        renderLegends();
        buildCharts(currentMetrics);
    }
}

function initializeLanguage() {
    applyLanguage(currentLanguage, true);

    languageToggleButtons.forEach((button) => {
        button.addEventListener("click", () => {
            applyLanguage(currentLanguage === "en" ? "ar" : "en", false);
        });
    });
}

function applyLanguage(language, skipSave) {
    currentLanguage = translations[language] ? language : "en";
    const t = getText();

    document.documentElement.lang = t.htmlLang;
    document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
    languageToggleButtons.forEach((button) => {
        button.textContent = t.toggleLabel;
    });

    translateStaticContent();
    if (currentAuth) {
        userRoleBadge.textContent = `${t.session}: ${currentAuth.name}`;
        heroAccessRole.textContent = currentAuth.name;
        setFixedStatusPills();
    }
    if (advisorFlowActive) {
        renderConversationFromState();
    } else {
        renderAdvisorIdle();
    }
    applyTheme(document.documentElement.dataset.theme || "dark", true);

    if (!skipSave) {
        localStorage.setItem(STORAGE_LANGUAGE_KEY, currentLanguage);
    }

    if (currentMetrics) {
        currentMetrics = buildMetrics(currentDashboardData);
        renderTelemetry(currentMetrics);
        renderFinancialSummary(currentMetrics);
        renderRecommendations(currentMetrics);
        renderOverview(currentMetrics);
        renderLegends();
        buildCharts(currentMetrics);
    }
}

function translateStaticContent() {
    const t = getText();
    const f = getFinancialText();
    const g = getGeminiSummaryText();
    const textMap = [
        [".auth-copy .hero__badge", t.authReady],
        [".auth-copy .section-kicker", t.secureAccess],
        [".auth-copy__title span:first-child", t.accessTitleA],
        [".auth-copy__title .hero__title-gradient", t.accessTitleB],
        [".auth-copy__description", t.authDescription],
        [".auth-demo-card:nth-child(1) .panel__eyebrow", t.signup],
        [".auth-demo-card:nth-child(1) h2", t.createAccountTitle],
        [".auth-demo-card:nth-child(1) p:last-child", t.createAccountCopy],
        [".auth-demo-card:nth-child(2) .panel__eyebrow", t.login],
        [".auth-demo-card:nth-child(2) h2", t.resumeTitle],
        [".auth-demo-card:nth-child(2) p:last-child", t.resumeCopy],
        [".auth-card__header .panel__eyebrow", t.factoryAuth],
        [".auth-card__header h2", t.accessCommand],
        [".auth-card__header .panel__copy", t.authCardCopy],
        ["#loginTabButton", t.login],
        ["#signupTabButton", t.signup],
        ["#loginForm .control-field:nth-child(1) span", t.email],
        ["#loginForm .control-field:nth-child(2) span", t.password],
        ["#signupForm .control-field:nth-child(1) span", t.fullName],
        ["#signupForm .control-field:nth-child(2) span", t.email],
        ["#signupForm .control-field:nth-child(3) span", t.password],
        ["#loginForm .auth-form__button", t.login],
        ["#signupForm .auth-form__button", t.createAccountButton],
        [".site-header .brand__text span", t.commandPlatform],
        [".site-nav a:nth-child(1)", t.home],
        [".site-nav a:nth-child(2)", t.dashboard],
        [".site-nav a:nth-child(3)", t.analytics],
        ["#logoutButton", t.logout],
        [".hero__content .hero__badge", t.systemOnline],
        [".hero__content .section-kicker", t.industrialNetwork],
        [".hero__content .hero__title span:first-child", t.heroTitleA],
        [".hero__content .hero__title .hero__title-gradient", t.heroTitleB],
        [".hero__description", t.heroCopy],
        [".hero__actions .button:nth-child(1)", t.enterDashboard],
        [".hero__actions .button:nth-child(2)", t.viewAnalytics],
        [".hero-panel__top .status-pill", t.liveTelemetry],
        ["#lastUpdated", t.synchronizing],
        [".hero-panel__metric span", t.networkUptime],
        [".hero-panel__rows div:nth-child(1) span", t.primaryLine],
        [".hero-panel__rows div:nth-child(1) strong", t.assemblyLine],
        [".hero-panel__rows div:nth-child(2) span", t.analyticsState],
        [".hero-panel__rows div:nth-child(3) span", t.signedIn],
        [".hero-panel__rows div:nth-child(4) span", t.themeMode],
        [".controls-section .section-kicker", t.inputLayer],
        [".controls-section h2", t.inputParameters],
        [".control-panel__header .panel__eyebrow", t.systemConfig],
        [".control-panel__header h3", t.systemConfig],
        [".control-panel__header .panel__copy", t.systemConfigCopy],
        [".control-form__grid .control-field:nth-child(1) span", t.totalProductionUnits],
        [".control-form__grid .control-field:nth-child(2) span", t.workingHoursH],
        [".control-form__grid .control-field:nth-child(3) span", t.goodProductsUnits],
        [".control-form__grid .control-field:nth-child(4) span", t.defectiveProductsUnits],
        [".control-form__grid .control-field:nth-child(5) span", t.machineFailuresCount],
        [".control-form__grid .control-field:nth-child(6) span", t.energyConsumption],
        [".control-form__grid .control-field:nth-child(7) span", t.plannedDowntimeH],
        [".control-form__grid .control-field:nth-child(8) span", t.idealCycleTimeSec],
        [".control-form__grid .control-field:nth-child(9) span", f.productNameType],
        [".control-form__grid .control-field:nth-child(10) span", f.unitSellingPrice],
        [".control-form__grid .control-field:nth-child(11) span", f.unitProductionCost],
        [".control-form__grid .control-field:nth-child(12) span", f.energyCostPerKwh],
        [".control-form__actions .button:nth-child(1)", t.generateTelemetry],
        ["#restoreDefaultsButton", t.restoreDefaults],
        ["#exportReportButton", t.exportReport || "Export Report"],
        [".telemetry-heading .section-kicker", t.liveMonitoring],
        [".telemetry-heading h2", t.liveTelemetry],
        [".telemetry-heading .status-pill", t.dataStreamActive],
        [".gemini-summary-heading .section-kicker", g.kicker],
        [".gemini-summary-heading h2", g.heading],
        ["#geminiSummaryButton", g.button],
        [".gemini-summary-panel .panel__eyebrow", g.eyebrow],
        [".gemini-summary-panel h3", g.title],
        [".gemini-summary-panel .panel__copy", g.copy],
        [".recommendations-heading .section-kicker", t.adaptiveGuidance],
        [".recommendations-heading h2", t.smartRecommendations],
        ["#goalPanel .panel__eyebrow", t.goalProfile],
        ["#goalPanel h3", t.personalize],
        ["#goalPanel .panel__copy", t.goalCopy],
        ["#questionProgress", advisorFlowActive ? formatQuestionProgress() : t.profileReady],
        [".analytics-section .section-kicker", t.factoryInsightLayer],
        [".analytics-section > .section-heading h2", t.productionAnalytics],
        [".panel--breakdown .panel__eyebrow", t.outputMix],
        [".panel--breakdown h3", t.productionBreakdown],
        [".panel--breakdown .panel__copy", t.breakdownCopy],
        [".panel--quality .panel__eyebrow", t.yieldDistribution],
        [".panel--quality h3", t.qualityRatio],
        [".panel--quality .panel__copy", t.qualityCopy],
        [".quality-metric--success span", t.goodYield],
        [".quality-metric--success p", t.goodYieldCopy],
        [".quality-metric--danger span", t.defectShare],
        [".quality-metric--danger p", t.defectShareCopy],
        [".panel--trends .panel__eyebrow", t.operationalBehavior],
        [".panel--trends h3", t.operationalTrends],
        [".panel--trends .panel__copy", t.trendsCopy]
    ];

    textMap.forEach(([selector, value]) => setText(selector, value));
    if (!geminiSummaryHasContent) {
        renderGeminiSummaryIdle();
    }
    document.querySelectorAll(".input-detail-button").forEach((button) => {
        const detail = inputDetailContent[button.dataset.inputDetail];
        const buttonText = currentLanguage === "ar" ? repairMojibakeText("طھظپط§طµظٹظ„") : "Details";
        const detailTitle = detail ? (currentLanguage === "ar" ? detail.titleAr : detail.titleEn) : "";

        button.textContent = buttonText;
        button.setAttribute("aria-label", currentLanguage === "ar" ? `${repairMojibakeText("ط¹ط±ط¶ طھظپط§طµظٹظ„")} ${detailTitle}` : `Show ${detailTitle} details`);
    });
    const productPlaceholderOption = inputElements.productName?.querySelector('option[value=""]');
    if (productPlaceholderOption) {
        productPlaceholderOption.textContent = currentLanguage === "ar" ? "اختر نوع المنتج" : "Choose product type";
    }

    if (!currentAuth) {
        setLoginStatus(t.loginHint, "default");
        setSignupStatus(t.signupHint, "default");
        setFixedStatusPills();
        userRoleBadge.textContent = `${t.session}: ${t.guest}`;
        heroAccessRole.textContent = t.guest;
        heroAnalyticsState.textContent = t.awaitingInput;
    }
}

function setText(selector, value) {
    const element = document.querySelector(selector);
    if (element) {
        element.textContent = repairMojibakeText(value);
    }
}

function getText() {
    return translations[currentLanguage] || translations.en;
}

function repairLocalizedContent() {
    repairCopyTree(translations);
    repairCopyTree(inputDetailContent);
    repairCopyTree(metricDetails);
}

function repairCopyTree(value) {
    if (!value || typeof value !== "object") {
        return value;
    }

    Object.entries(value).forEach(([key, child]) => {
        if (typeof child === "string") {
            value[key] = repairMojibakeText(child);
        } else if (child && typeof child === "object") {
            repairCopyTree(child);
        }
    });

    return value;
}

function repairMojibakeText(value) {
    const text = String(value ?? "");

    if (!/[طظ][\u0080-\u00ff€‚ƒ„…†‡ˆ‰‹Œژڈگک™ڑ›œں]|[â€][\u0080-\u00ff]|أ[—·]/.test(text)) {
        return text;
    }

    try {
        const bytes = [];

        for (const char of text) {
            const code = char.codePointAt(0);
            if (code <= 0x7f) {
                bytes.push(code);
            } else if (WINDOWS_1256_BYTE_BY_CHAR[char] !== undefined) {
                bytes.push(WINDOWS_1256_BYTE_BY_CHAR[char]);
            } else if (code <= 0xff) {
                bytes.push(code);
            } else {
                return text;
            }
        }

        return new TextDecoder("utf-8", { fatal: false }).decode(new Uint8Array(bytes));
    } catch (error) {
        return text;
    }
}

function getFinancialText() {
    if (currentLanguage === "ar") {
        return repairCopyTree({
            productNameType: "ط§ط³ظ… ط§ظ„ظ…ظ†طھط¬ / ط§ظ„ظ†ظˆط¹",
            unitSellingPrice: "ط³ط¹ط± ط¨ظٹط¹ ط§ظ„ظˆط­ط¯ط© ($)",
            unitProductionCost: "طھظƒظ„ظپط© ط¥ظ†طھط§ط¬ ط§ظ„ظˆط­ط¯ط© ($)",
            energyCostPerKwh: "طھظƒظ„ظپط© ط§ظ„ط·ط§ظ‚ط© ظ„ظƒظ„ ظƒ.ظˆ.ط³ ($)",
            productPlaceholder: "ظ‚ط·ط¹ط© ظ…ط­ط±ظƒ A",
            productEconomics: "ط§ظ‚طھطµط§ط¯ظٹط§طھ ط§ظ„ظ…ظ†طھط¬",
            notSpecified: "ط؛ظٹط± ظ…ط­ط¯ط¯",
            price: "ط§ظ„ط³ط¹ط±",
            cost: "ط§ظ„طھظƒظ„ظپط©",
            energy: "ط§ظ„ط·ط§ظ‚ط©",
            revenue: "ط§ظ„ط¥ظٹط±ط§ط¯ط§طھ",
            productionCost: "طھظƒظ„ظپط© ط§ظ„ط¥ظ†طھط§ط¬",
            grossProfit: "ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط±ط¨ط­",
            lossFromDefects: "ط§ظ„ط®ط³ط§ط±ط© ظ…ظ† ط§ظ„ط¹ظٹظˆط¨",
            wasteEnergyCost: "طھظƒظ„ظپط© ط§ظ„ط·ط§ظ‚ط© ط§ظ„ظ…ظ‡ط¯ط±ط©",
            costOfPoorQuality: "طھظƒظ„ظپط© ط¶ط¹ظپ ط§ظ„ط¬ظˆط¯ط©",
            profitMargin: "ظ‡ط§ظ…ط´ ط§ظ„ط±ط¨ط­",
            revenueFormula: "ط§ظ„ط¥ظٹط±ط§ط¯ط§طھ = ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط© أ— ط³ط¹ط± ط¨ظٹط¹ ط§ظ„ظˆط­ط¯ط©",
            productionCostFormula: "طھظƒظ„ظپط© ط§ظ„ط¥ظ†طھط§ط¬ = ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط¥ظ†طھط§ط¬ أ— طھظƒظ„ظپط© ط¥ظ†طھط§ط¬ ط§ظ„ظˆط­ط¯ط©",
            grossProfitFormula: "ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط±ط¨ط­ = ط§ظ„ط¥ظٹط±ط§ط¯ط§طھ - طھظƒظ„ظپط© ط§ظ„ط¥ظ†طھط§ط¬",
            lossFromDefectsFormula: "ط§ظ„ط®ط³ط§ط±ط© = ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ظ…ط¹ظٹط¨ط© أ— ط³ط¹ط± ط¨ظٹط¹ ط§ظ„ظˆط­ط¯ط©",
            wasteEnergyCostFormula: "طھظƒظ„ظپط© ط§ظ„ظ‡ط¯ط± = ط§ظ„ط·ط§ظ‚ط© ط§ظ„ظ…ظ‡ط¯ط±ط© أ— طھظƒظ„ظپط© ط§ظ„ط·ط§ظ‚ط© ظ„ظƒظ„ ظƒ.ظˆ.ط³",
            costOfPoorQualityFormula: "طھظƒظ„ظپط© ط¶ط¹ظپ ط§ظ„ط¬ظˆط¯ط© = ط®ط³ط§ط±ط© ط§ظ„ط¹ظٹظˆط¨ + طھظƒظ„ظپط© ط§ظ„ط·ط§ظ‚ط© ط§ظ„ظ…ظ‡ط¯ط±ط©",
            profitMarginFormula: "ظ‡ط§ظ…ط´ ط§ظ„ط±ط¨ط­ = ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط±ط¨ط­ أ· ط§ظ„ط¥ظٹط±ط§ط¯ط§طھ أ— 100",
            revenueSubtitle: "ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط© أ— ط³ط¹ط± ط§ظ„ط¨ظٹط¹",
            productionCostSubtitle: "ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط¥ظ†طھط§ط¬ أ— طھظƒظ„ظپط© ط§ظ„ظˆط­ط¯ط©",
            grossProfitSubtitle: "ط§ظ„ط¥ظٹط±ط§ط¯ط§طھ ط¨ط¹ط¯ ط·ط±ط­ طھظƒظ„ظپط© ط§ظ„ط¥ظ†طھط§ط¬",
            lossFromDefectsSubtitle: "ظ‚ظٹظ…ط© ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„ظ…ط¹ظٹط¨ط© ط؛ظٹط± ط§ظ„ظ‚ط§ط¨ظ„ط© ظ„ظ„ط¨ظٹط¹",
            wasteEnergyCostSubtitle: "طھظƒظ„ظپط© ط§ظ„ط·ط§ظ‚ط© ط§ظ„ظ…ط³طھظ‡ظ„ظƒط© ظپظٹ ط§ظ„ط¹ظٹظˆط¨",
            costOfPoorQualitySubtitle: "ط®ط³ط§ط±ط© ط§ظ„ط¹ظٹظˆط¨ + طھظƒظ„ظپط© ط§ظ„ط·ط§ظ‚ط© ط§ظ„ظ…ظ‡ط¯ط±ط©",
            profitMarginSubtitle: "ظ†ط³ط¨ط© ط§ظ„ط±ط¨ط­ ظ…ظ† ط§ظ„ط¥ظٹط±ط§ط¯ط§طھ"
        });
    }

    return {
        productNameType: "Product Name / Type",
        unitSellingPrice: "Unit Selling Price ($)",
        unitProductionCost: "Unit Production Cost ($)",
        energyCostPerKwh: "Energy Cost per kWh ($)",
        productPlaceholder: "Motor Part A",
        productEconomics: "Product Economics",
        notSpecified: "Not specified",
        price: "Price",
        cost: "Cost",
        energy: "Energy",
        revenue: "Revenue",
        productionCost: "Production Cost",
        grossProfit: "Gross Profit",
        lossFromDefects: "Loss from Defects",
        wasteEnergyCost: "Waste Energy Cost",
        costOfPoorQuality: "Cost of Poor Quality",
        profitMargin: "Profit Margin",
        revenueFormula: "Revenue = Good Products x Unit Selling Price",
        productionCostFormula: "Production Cost = Total Production x Unit Production Cost",
        grossProfitFormula: "Gross Profit = Revenue - Production Cost",
        lossFromDefectsFormula: "Loss = Defective Products x Unit Selling Price",
        wasteEnergyCostFormula: "Waste Cost = Energy Waste x Energy Cost per kWh",
        costOfPoorQualityFormula: "COPQ = Loss from Defects + Waste Energy Cost",
        profitMarginFormula: "Profit Margin = Gross Profit / Revenue x 100",
        revenueSubtitle: "Good products x selling price",
        productionCostSubtitle: "Total units x unit cost",
        grossProfitSubtitle: "Revenue minus production cost",
        lossFromDefectsSubtitle: "Defective units x selling price",
        wasteEnergyCostSubtitle: "Energy waste x energy cost",
        costOfPoorQualitySubtitle: "Defect loss plus waste energy cost",
        profitMarginSubtitle: "Gross profit divided by revenue"
    };
}

function getGeminiSummaryText() {
    if (currentLanguage === "ar") {
        return repairCopyTree({
            kicker: "طھط­ظ„ظٹظ„ Gemini",
            heading: "ظ…ظ„ط®طµ Gemini ظ„ظ„ظ†طھط§ط¦ط¬",
            button: "ط¥ظ†ط´ط§ط، ظ…ظ„ط®طµ Gemini",
            eyebrow: "ظ…ط³طھط´ط§ط± ط­ظ„ ط§ظ„ظ…ط´ظƒظ„ط§طھ",
            title: "ظ…ظ„ط®طµ ظˆظ†طµط§ط¦ط­ ظˆط­ظ„ظˆظ„",
            copy: "ظˆظ„ظ‘ط¯ ط§ظ„ظ‚ظٹط§ط³ط§طھ ط£ظˆظ„ظ‹ط§طŒ ط«ظ… ط§ط·ظ„ط¨ ظ…ظ† Gemini طھظ„ط®ظٹطµ ط§ظ„ظ†طھط§ط¦ط¬ ط§ظ„طھظٹ ط£ط¯ط®ظ„طھظ‡ط§ ظˆط§ظ‚طھط±ط§ط­ ط­ظ„ظˆظ„ ط¹ظ…ظ„ظٹط©.",
            waiting: "ظپظٹ ط§ظ†طھط¸ط§ط± ط§ظ„ط¨ظٹط§ظ†ط§طھ",
            ready: "ط¬ط§ظ‡ط² ظ„ظ„طھط­ظ„ظٹظ„",
            loading: "Gemini ظٹط­ظ„ظ„ ط§ظ„ظ†طھط§ط¦ط¬...",
            done: "طھظ… ط¥ظ†ط´ط§ط، ط§ظ„ظ…ظ„ط®طµ",
            fallback: "طھظ… ط¹ط±ط¶ ظ…ظ„ط®طµ ظ…ط­ظ„ظٹ ظ„ط£ظ† Gemini ط؛ظٹط± ظ…طھط§ط­ ط§ظ„ط¢ظ†",
            needAuth: "ط³ط¬ظ‘ظ„ ط§ظ„ط¯ط®ظˆظ„ ط£ظˆظ„ظ‹ط§ ظ‚ط¨ظ„ ط·ظ„ط¨ ظ…ظ„ط®طµ Gemini.",
            needData: "ط£ط¯ط®ظ„ ط¨ظٹط§ظ†ط§طھ ط§ظ„ظ…طµظ†ط¹ ظˆط§ط¶ط؛ط· طھظˆظ„ظٹط¯ ط§ظ„ظ‚ظٹط§ط³ط§طھ ط£ظˆظ„ظ‹ط§.",
            idle: "ظˆظ„ظ‘ط¯ ط§ظ„ظ‚ظٹط§ط³ط§طھ ظ„طھظپط¹ظٹظ„ ظ…ظ„ط®طµ Gemini.",
            readyCopy: "ط§ظ„ط¨ظٹط§ظ†ط§طھ ط¬ط§ظ‡ط²ط©. ط§ط¶ط؛ط· ط²ط± ط¥ظ†ط´ط§ط، ظ…ظ„ط®طµ Gemini ظ„ظ„ط­طµظˆظ„ ط¹ظ„ظ‰ ظ†طµط§ط¦ط­ ظˆط­ظ„ظˆظ„ ظ„ظ„ظ…ط´ظƒظ„ط§طھ.",
            fallbackTitle: "ظ…ظ„ط®طµ طھط´ط؛ظٹظ„ظٹ ط³ط±ظٹط¹",
            localRiskTitle: "ط£ظ‡ظ… ظ…ط´ظƒظ„ط©",
            localAdviceTitle: "ظ†طµط§ط¦ط­ ظپظˆط±ظٹط©",
            localFixTitle: "ط­ظ„ ط¹ظ…ظ„ظٹ ظ…ظ‚طھط±ط­"
        });
    }

    return {
        kicker: "Gemini Analysis",
        heading: "Gemini Results Summary",
        button: "Generate Gemini Summary",
        eyebrow: "Problem Solving Advisor",
        title: "Summary, Advice, and Fixes",
        copy: "Generate telemetry first, then ask Gemini to summarize the entered results and suggest practical fixes.",
        waiting: "Waiting for data",
        ready: "Ready to analyze",
        loading: "Gemini is analyzing...",
        done: "Summary generated",
        fallback: "Local summary shown because Gemini is unavailable",
        needAuth: "Sign in before requesting a Gemini summary.",
        needData: "Enter factory data and generate telemetry first.",
        idle: "Generate telemetry to enable the Gemini summary.",
        readyCopy: "Data is ready. Click Generate Gemini Summary to get advice and problem-solving guidance.",
        fallbackTitle: "Quick Operations Summary",
        localRiskTitle: "Main Issue",
        localAdviceTitle: "Immediate Advice",
        localFixTitle: "Suggested Fix"
    };
}

function renderAdvisorIdle() {
    if (!questionChatLog || !questionOptions || !questionProgress || !recommendationLoading) {
        return;
    }

    const t = getText();
    questionProgress.textContent = t.advisorProgressReady;
    questionChatLog.innerHTML = `<div class="chat-bubble chat-bubble--system">${t.advisorIdle}</div>`;
    questionOptions.innerHTML = "";
    recommendationLoading.hidden = true;
    recommendationLoading.querySelector("span:last-child").textContent = t.advisorLoading;
}

function clearRecommendationsSection() {
    latestRecommendations = [];
    conversationAnswers = [];
    currentQuestionIndex = 0;
    pendingRecommendationMetrics = null;
    advisorFlowActive = false;
    renderAdvisorIdle();
    recommendationsList.innerHTML = "";
    heroAnalyticsState.textContent = getText().awaitingInput;
}

function setFixedStatusPills() {
    // Status pills were removed from the UI; keep this as a safe no-op for existing calls.
}

function formatQuestionProgress() {
    return getText().advisorProgress
        .replace("{current}", String(currentQuestionIndex + 1))
        .replace("{total}", String(advisorQuestions.length));
}

function getQuestionText(question) {
    return getText()[question.questionKey];
}

function getOptionLabel(option) {
    return getText()[option.labelKey];
}

function appendChatBubble(type, message) {
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble chat-bubble--${type}`;
    bubble.textContent = message;
    questionChatLog.appendChild(bubble);
    questionChatLog.scrollTop = questionChatLog.scrollHeight;
}

function renderConversationFromState() {
    if (!advisorFlowActive) {
        renderAdvisorIdle();
        return;
    }

    questionProgress.textContent = formatQuestionProgress();
    questionChatLog.innerHTML = "";

    conversationAnswers.forEach((answer) => {
        appendChatBubble("system", answer.questionText);
        appendChatBubble("user", answer.answerLabel);
    });

    if (currentQuestionIndex < advisorQuestions.length) {
        const question = advisorQuestions[currentQuestionIndex];
        appendChatBubble("system", getQuestionText(question));
        renderQuestionOptions(question);
    }
}

function configureChartDefaults() {
    const tokens = getThemeTokens();
    Chart.defaults.devicePixelRatio = getChartPixelRatio();
    Chart.defaults.font.family = currentLanguage === "ar" ? '"Plus Jakarta Sans", sans-serif' : '"Plus Jakarta Sans", sans-serif';
    Chart.defaults.color = tokens.tickColor;
    Chart.defaults.borderColor = tokens.gridColor;
    Chart.defaults.plugins.legend.display = false;
    Chart.defaults.animation.duration = 1000;
    Chart.defaults.animation.easing = "easeOutQuart";
    Chart.defaults.responsive = false;
    Chart.defaults.maintainAspectRatio = false;
}

function bindAuthControls() {
    loginForm.addEventListener("submit", handleLoginSubmit);
    signupForm.addEventListener("submit", handleSignupSubmit);
    loginTabButton.addEventListener("click", () => setAuthView("login"));
    signupTabButton.addEventListener("click", () => setAuthView("signup"));
    logoutButton.addEventListener("click", handleLogout);
}

function restoreAuthState() {
    const rawAuth = localStorage.getItem(STORAGE_AUTH_KEY);

    if (!rawAuth) {
        setAuthenticatedState(null);
        return;
    }

    try {
        const parsedAuth = JSON.parse(rawAuth);
        const matchingUser = getStoredUsers().find((user) => user.email === parsedAuth.email);
        if (!matchingUser) {
            localStorage.removeItem(STORAGE_AUTH_KEY);
        }
        setAuthenticatedState(matchingUser || null);
    } catch (error) {
        localStorage.removeItem(STORAGE_AUTH_KEY);
        setAuthenticatedState(null);
    }
}

async function handleLoginSubmit(event) {
    event.preventDefault();

    const email = loginEmailInput.value.trim().toLowerCase();
    const password = loginPasswordInput.value;

    if (!email || !password) {
        setLoginStatus(currentLanguage === "ar" ? "ط£ط¯ط®ظ„ ط§ظ„ط¨ط±ظٹط¯ ظˆظƒظ„ظ…ط© ط§ظ„ظ…ط±ظˆط± ظ„ظ„ظ…طھط§ط¨ط¹ط©." : "Enter both email and password to continue.", "error");
        return;
    }

    const passwordHash = await hashSensitiveValue(password);
    const matchedUser = getStoredUsers().find((user) => {
        const legacyPasswordMatches = user.password && user.password === password;
        const hashMatches = user.passwordHash && user.passwordHash === passwordHash;
        return user.email === email && (hashMatches || legacyPasswordMatches);
    });

    if (!matchedUser) {
        recordDatabaseEvent("failed_login", { email });
        setLoginStatus(currentLanguage === "ar" ? "ط§ظ„ط¨ط±ظٹط¯ ط£ظˆ ظƒظ„ظ…ط© ط§ظ„ظ…ط±ظˆط± ط؛ظٹط± طµط­ظٹط­ط©. ط±ط§ط¬ط¹ ط§ظ„ط¨ظٹط§ظ†ط§طھ ظˆط­ط§ظˆظ„ ظ…ط±ط© ط£ط®ط±ظ‰." : "Invalid email or password. Check your credentials and try again.", "error");
        return;
    }

    setAuthenticatedState(matchedUser);
    localStorage.setItem(STORAGE_AUTH_KEY, JSON.stringify({
        email: matchedUser.email
    }));
    setLoginStatus(currentLanguage === "ar" ? `ظ…ط±ط­ط¨ظ‹ط§ ط¨ط¹ظˆط¯طھظƒطŒ ${matchedUser.name}.` : `Welcome back, ${matchedUser.name}.`, "success");
    recordDatabaseEvent("login", {
        userId: matchedUser.id,
        email: matchedUser.email,
        name: matchedUser.name
    });
    loginForm.reset();
}

async function handleSignupSubmit(event) {
    event.preventDefault();

    const name = signupNameInput.value.trim();
    const email = signupEmailInput.value.trim().toLowerCase();
    const password = signupPasswordInput.value;
    const validationMessage = validateSignupInput(name, email, password);

    if (validationMessage) {
        setSignupStatus(validationMessage, "error");
        return;
    }

    const users = getStoredUsers();
    const existingUser = users.find((user) => user.email === email);

    if (existingUser) {
        setSignupStatus(currentLanguage === "ar" ? "ظٹظˆط¬ط¯ ط­ط³ط§ط¨ ط¨ظ‡ط°ط§ ط§ظ„ط¨ط±ظٹط¯ ط¨ط§ظ„ظپط¹ظ„. ط³ط¬ظ‘ظ„ ط§ظ„ط¯ط®ظˆظ„ ط¨ط¯ظ„ظ‹ط§ ظ…ظ† ط°ظ„ظƒ." : "An account with this email already exists. Please log in instead.", "error");
        setAuthView("login");
        loginEmailInput.value = email;
        loginEmailInput.focus();
        return;
    }

    const userId = crypto.randomUUID ? crypto.randomUUID() : `user-${Date.now()}`;
    const createdAt = new Date().toISOString();
    const passwordHash = await hashSensitiveValue(password);
    const userRecord = {
        id: userId,
        name,
        email,
        passwordHash,
        passwordMasked: maskPassword(password),
        createdAt
    };

    users.push(userRecord);

    saveStoredUsers(users);
    saveUserToDatabase(userRecord);
    recordDatabaseEvent("signup", {
        userId,
        email,
        name
    });
    signupForm.reset();
    setSignupStatus(currentLanguage === "ar" ? "طھظ… ط¥ظ†ط´ط§ط، ط§ظ„ط­ط³ط§ط¨ ط¨ظ†ط¬ط§ط­. ظٹظ…ظƒظ†ظƒ ط§ظ„ط¢ظ† طھط³ط¬ظٹظ„ ط§ظ„ط¯ط®ظˆظ„." : "Account created successfully. You can now log in with your credentials.", "success");
    setAuthView("login");
    loginEmailInput.value = email;
    loginPasswordInput.value = "";
    setLoginStatus(currentLanguage === "ar" ? "طھظ… ط¥ظ†ط´ط§ط، ط§ظ„ط­ط³ط§ط¨. ط³ط¬ظ‘ظ„ ط§ظ„ط¯ط®ظˆظ„ ظ„ط¯ط®ظˆظ„ ظ…ط±ظƒط² ط§ظ„ظ‚ظٹط§ط¯ط©." : "Account created. Log in to enter the command center.", "success");
    loginPasswordInput.focus();
}

function handleLogout() {
    if (currentAuth) {
        recordDatabaseEvent("logout", {
            email: currentAuth.email,
            name: currentAuth.name
        });
    }

    currentAuth = null;
    localStorage.removeItem(STORAGE_AUTH_KEY);
    loginForm.reset();
    signupForm.reset();
    currentDashboardData = cloneDashboardData(zeroDashboardData);
    populateInputs(currentDashboardData);
    updateDashboard(currentDashboardData, false);
    setAuthenticatedState(null);
    setFixedStatusPills();
}

function setAuthenticatedState(user) {
    currentAuth = user ? { email: user.email, name: user.name } : null;
    const isAuthenticated = Boolean(currentAuth);

    authShell.hidden = isAuthenticated;
    appShell.hidden = !isAuthenticated;
    document.body.classList.toggle("auth-locked", !isAuthenticated);

    if (!isAuthenticated) {
        const t = getText();
        userRoleBadge.textContent = `${t.session}: ${t.guest}`;
        heroAccessRole.textContent = t.guest;
        heroAnalyticsState.textContent = t.awaitingInput;
        setFixedStatusPills();
        setLoginStatus(t.loginHint, "default");
        setSignupStatus(t.signupHint, "default");
        setAuthView("login");
        loginEmailInput.focus();
        return;
    }

    userRoleBadge.textContent = `${getText().session}: ${currentAuth.name}`;
    heroAccessRole.textContent = currentAuth.name;
    applyAuthenticationPermissions();

    if (currentMetrics) {
        requestAnimationFrame(() => {
            renderLegends();
            buildCharts(currentMetrics);
        });
    }
}

function applyAuthenticationPermissions() {
    Object.values(inputElements).forEach((input) => {
        input.disabled = false;
    });

    analyticsForm.querySelectorAll("button").forEach((button) => {
        button.disabled = false;
    });

    setFixedStatusPills();
}

function bindInputControls() {
    analyticsForm.addEventListener("submit", handleAnalyticsGenerate);
    restoreDefaultsButton.addEventListener("click", handleRestoreDefaults);
    exportReportButton?.addEventListener("click", exportTelemetryReport);
}

function bindGeminiSummaryControls() {
    geminiSummaryButton?.addEventListener("click", handleGeminiSummaryRequest);
    renderGeminiSummaryIdle();
}

function bindGoalQuestionnaire() {
    renderAdvisorIdle();
}

function bindScrollActions() {
    document.querySelectorAll("[data-scroll-target]").forEach((button) => {
        button.addEventListener("click", () => {
            const target = document.querySelector(button.dataset.scrollTarget);

            if (target) {
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });
}

function bindChartSizing() {
    if (typeof ResizeObserver === "undefined") {
        return;
    }

    chartResizeObserver = new ResizeObserver(() => {
        scheduleChartRefresh();
    });

    chartContainers.forEach((container) => {
        chartResizeObserver.observe(container);
    });
}

function handleAnalyticsGenerate(event) {
    event.preventDefault();

    if (!currentAuth) {
        setInputStatus(getText().authGenerateError, "error");
        return;
    }

    const nextData = readInputData();
    const validationMessage = validateInputData(nextData);

    if (validationMessage) {
        setInputStatus(validationMessage, "error");
        return;
    }

    currentDashboardData = nextData;
    latestRecommendations = [];
    updateDashboard(currentDashboardData, false, { skipRecommendations: true });
    renderGeminiSummaryReady();
    saveTelemetrySubmissionToDatabase(nextData, currentMetrics);
    startAdvisorQuestionFlow(currentMetrics);
    recordDatabaseEvent("generate_telemetry", {
        email: currentAuth.email,
        totalProduction: nextData.totalProduction,
        oee: currentMetrics.oee
    });
    setInputStatus(getText().generated, "success");
}

function handleRestoreDefaults() {
    if (!currentAuth) {
        setInputStatus(getText().authResetError, "error");
        return;
    }

    currentDashboardData = cloneDashboardData(zeroDashboardData);
    populateInputs(currentDashboardData);
    latestRecommendations = [];
    advisorFlowActive = false;
    renderAdvisorIdle();
    updateDashboard(currentDashboardData, false);
    clearRecommendationsSection();
    renderGeminiSummaryIdle();
    recordDatabaseEvent("restore_defaults", {
        email: currentAuth.email
    });
    setFixedStatusPills();
}


function updateDashboard(data, isInitialLoad, options = {}) {
    currentMetrics = buildMetrics(data);
    renderTelemetry(currentMetrics);
    renderFinancialSummary(currentMetrics);
    if (!options.skipRecommendations) {
        renderRecommendations(currentMetrics);
    }
    renderOverview(currentMetrics);
    buildCharts(currentMetrics);

    setFixedStatusPills();
}

function exportTelemetryReport() {
    const metrics = currentMetrics || buildMetrics(currentDashboardData);
    const generatedAt = new Date();
    const reportRows = [
        ["Section", "Item", "Value", "Notes"],
        ["Report Metadata", "Generated At", generatedAt.toLocaleString(), generatedAt.toISOString()],
        ["Report Metadata", "User", currentAuth?.name || "Guest", currentAuth?.email || ""],
        ["Product", "Product Name / Type", metrics.productName || "Not specified", ""],
        ["Product", "Unit Selling Price", formatMetric(metrics.unitSellingPrice, "currency", false), ""],
        ["Product", "Unit Production Cost", formatMetric(metrics.unitProductionCost, "currency", false), ""],
        ["Product", "Energy Cost per kWh", formatMetric(metrics.energyCostPerKwh, "currency", false), ""]
    ];

    const metricRows = [
        ...telemetryCards.map((card) => [
            "Live Telemetry",
            getMetricTitle(card.key),
            formatMetric(metrics[card.key], card.format, false),
            getMetricSubtitle(card.key)
        ]),
        ["Live Telemetry", "Working Hours", formatMetric(metrics.workingHours, "hours", false), "Current operating time"],
        ["Live Telemetry", "Energy Consumption", formatMetric(metrics.energyUsage, "energy", false), "Total current energy use"],
        ["Live Telemetry", "Defect Rate", formatMetric(metrics.defectRate, "percent", false), "Defective units divided by total production"],
        ["Live Telemetry", "Failure Rate", formatMetric(metrics.failureRate, "decimal", false), "Machine failures divided by working hours"],
        ["Live Telemetry", "Planned Downtime", formatMetric(metrics.plannedDowntime, "hours", false), "Scheduled or accumulated downtime"],
        ["Live Telemetry", "Ideal Cycle Time", `${Number(metrics.idealCycleTime || 0).toFixed(2)} sec/unit`, "Used in OEE performance calculation"],
        ["Financial", "Revenue", formatMetric(metrics.revenue, "currency", false), "Good Products x Unit Selling Price"],
        ["Financial", "Production Cost", formatMetric(metrics.productionCost, "currency", false), "Total Production x Unit Production Cost"],
        ["Financial", "Gross Profit", formatMetric(metrics.grossProfit, "currency", false), "Revenue - Production Cost"],
        ["Financial", "Loss from Defects", formatMetric(metrics.lossFromDefects, "currency", false), "Defective Products x Unit Selling Price"],
        ["Financial", "Profit Margin", formatMetric(metrics.profitMargin, "percent", false), "Gross Profit / Revenue x 100"],
        ["Financial", "Cost of Poor Quality", formatMetric(metrics.costOfPoorQuality, "currency", false), "Loss from Defects + Waste Cost"]
    ];

    const recommendationRows = latestRecommendations.length
        ? latestRecommendations.map((item, index) => [
            "AI Recommendations",
            `Recommendation ${index + 1}: ${stripCsvText(item.title)}`,
            stripCsvText(item.descriptionEn || item.description || item.message || ""),
            stripCsvText(item.descriptionAr || item.icon || "")
        ])
        : [[
            "AI Recommendations",
            "Waiting For Recommendations",
            "No AI recommendations generated yet.",
            "Generate telemetry and answer the advisor questions to include recommendations."
        ]];

    const csv = [...reportRows, ...metricRows, ...recommendationRows]
        .map((row) => row.map(escapeCsvCell).join(","))
        .join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const timestamp = generatedAt.toISOString().replace(/[:.]/g, "-");

    link.href = url;
    link.download = `smart-factory-report-${timestamp}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    setInputStatus(currentLanguage === "ar" ? "طھظ… طھطµط¯ظٹط± ط§ظ„طھظ‚ط±ظٹط± ط¨ظ†ط¬ط§ط­." : "Report exported successfully.", "success");
    recordDatabaseEvent("export_report", {
        email: currentAuth?.email || "guest",
        generatedAt: generatedAt.toISOString(),
        metricsCount: metricRows.length,
        recommendationsCount: latestRecommendations.length
    });
}

function escapeCsvCell(value) {
    const text = String(value ?? "");
    return `"${text.replace(/"/g, '""')}"`;
}

function stripCsvText(value) {
    return String(value ?? "").replace(/\s+/g, " ").trim();
}

function renderFinancialSummary(metrics) {
    if (!financialSummaryPanel) {
        return;
    }

    const f = getFinancialText();
    const productName = metrics.productName || f.notSpecified;
    financialSummaryPanel.innerHTML = `
        <div class="financial-summary__header">
            <div>
                <p class="panel__eyebrow">${f.productEconomics}</p>
                <h3>${productName}</h3>
            </div>
            <div class="financial-summary__meta">
                <span>${f.price}: ${formatMetric(metrics.unitSellingPrice, "currency", false)}</span>
                <span>${f.cost}: ${formatMetric(metrics.unitProductionCost, "currency", false)}</span>
                <span>${f.energy}: ${formatMetric(metrics.energyCostPerKwh, "currency", false)} / kWh</span>
            </div>
        </div>
        <div class="financial-summary__grid">
            ${renderFinancialSummaryItem(f.revenue, f.revenueFormula, metrics.revenue, "currency")}
            ${renderFinancialSummaryItem(f.productionCost, f.productionCostFormula, metrics.productionCost, "currency")}
            ${renderFinancialSummaryItem(f.grossProfit, f.grossProfitFormula, metrics.grossProfit, "currency")}
            ${renderFinancialSummaryItem(f.lossFromDefects, f.lossFromDefectsFormula, metrics.lossFromDefects, "currency")}
            ${renderFinancialSummaryItem(f.wasteEnergyCost, f.wasteEnergyCostFormula, metrics.energyWasteCost, "currency")}
            ${renderFinancialSummaryItem(f.costOfPoorQuality, f.costOfPoorQualityFormula, metrics.costOfPoorQuality, "currency")}
            ${renderFinancialSummaryItem(f.profitMargin, f.profitMarginFormula, metrics.profitMargin, "percent")}
        </div>
    `;
}

function renderFinancialSummaryItem(label, note, value, format) {
    return `
        <div class="financial-summary__item">
            <span>${label}</span>
            <strong>${formatMetric(value, format, false)}</strong>
            <small>${note}</small>
        </div>
    `;
}

function populateInputs(data) {
    Object.entries(inputElements).forEach(([key, input]) => {
        input.value = data[key];
    });
}

function readInputData() {
    return {
        totalProduction: Number(inputElements.totalProduction.value),
        goodProducts: Number(inputElements.goodProducts.value),
        defectiveProducts: Number(inputElements.defectiveProducts.value),
        machineFailures: Number(inputElements.machineFailures.value),
        energyUsage: Number(inputElements.energyUsage.value),
        workingHours: Number(inputElements.workingHours.value),
        plannedDowntime: Number(inputElements.plannedDowntime.value),
        idealCycleTime: Number(inputElements.idealCycleTime.value),
        productName: inputElements.productName.value.trim(),
        unitSellingPrice: Number(inputElements.unitSellingPrice.value || 0),
        unitProductionCost: Number(inputElements.unitProductionCost.value || 0),
        energyCostPerKwh: Number(inputElements.energyCostPerKwh.value || 0)
    };
}

function validateInputData(data) {
    const numericValues = getNumericDashboardValues(data);

    if (numericValues.some((value) => Number.isNaN(value))) {
        return getText().invalidNumbers;
    }

    if (numericValues.some((value) => value < 0)) {
        return getText().negativeError;
    }

    if (data.totalProduction === 0) {
        return getText().totalError;
    }

    if (data.workingHours <= 0) {
        return getText().hoursError;
    }

    if (data.plannedDowntime >= data.workingHours) {
        return getText().downtimeError;
    }

    if (data.idealCycleTime <= 0) {
        return getText().cycleTimeError;
    }

    if (!data.productName) {
        return "Product Name / Type is needed before generating financial telemetry.";
    }

    if (data.unitSellingPrice <= 0) {
        return "Unit Selling Price is needed and must be greater than 0.";
    }

    if (data.unitProductionCost <= 0) {
        return "Unit Production Cost is needed and must be greater than 0.";
    }

    if (data.energyCostPerKwh <= 0) {
        return "Energy Cost per kWh is needed and must be greater than 0.";
    }

    if (data.goodProducts + data.defectiveProducts > data.totalProduction) {
        return getText().sumError;
    }

    return "";
}

function buildMetrics(data) {
    const operationalTrends = buildOperationalTrends(data);
    const oeeMetrics = calculateOEE(data);
    const energyWaste = calculateEnergyWasteIndex(data);
    const reliability = simulateReliabilityMetrics(data.machineFailures, data.workingHours, data.plannedDowntime);
    const financial = calculateFinancialMetrics(data, energyWaste);
    const defectRate = data.totalProduction > 0 ? (data.defectiveProducts / data.totalProduction) * 100 : 0;
    const peakEnergy = Math.max(...operationalTrends.energy);
    const latestEnergy = operationalTrends.energy.at(-1);
    const peakDrop = peakEnergy > 0 ? ((peakEnergy - latestEnergy) / peakEnergy) * 100 : 0;

    return {
        ...data,
        operationalTrends,
        ...oeeMetrics,
        ...energyWaste,
        ...reliability,
        ...financial,
        efficiencyRate: oeeMetrics.qualityRate,
        productionPerHour: roundToTwo(oeeMetrics.actualThroughputPerHour),
        defectRate: roundToTwo(defectRate),
        failureRate: reliability.failureRate,
        peakDrop: Math.max(0, roundToTwo(peakDrop))
    };
}

// OEE = Availability x Performance x Quality.
// Availability removes downtime from scheduled operating time.
// Performance compares ideal production time with actual runtime.
// Quality measures the share of good units in total output.
function calculateOEE(data) {
    const plannedProductionHours = Math.max(data.workingHours, 0);
    const runtimeHours = Math.max(plannedProductionHours - data.plannedDowntime, 0);
    const scheduledSeconds = plannedProductionHours * 3600;
    const idealProductionSeconds = data.idealCycleTime * data.totalProduction;
    const availability = plannedProductionHours > 0 ? runtimeHours / plannedProductionHours : 0;
    const performance = scheduledSeconds > 0 ? idealProductionSeconds / scheduledSeconds : 0;
    const quality = data.totalProduction > 0 ? data.goodProducts / data.totalProduction : 0;
    const cappedPerformance = clamp(performance, 0, 1.5);
    const oee = availability * cappedPerformance * quality;

    return {
        availability: roundToTwo(availability * 100),
        performance: roundToTwo(cappedPerformance * 100),
        qualityRate: roundToTwo(quality * 100),
        oee: roundToTwo(oee * 100),
        runtimeHours: roundToTwo(runtimeHours),
        plannedProductionHours: roundToTwo(plannedProductionHours),
        actualThroughputPerHour: runtimeHours > 0 ? data.totalProduction / runtimeHours : 0
    };
}

// Allocates total energy proportionally by produced unit.
// This isolates the kWh and money spent on defective units.
function calculateEnergyWasteIndex(data, energyPricePerKwh = 0.18) {
    const pricePerKwh = data.energyCostPerKwh || energyPricePerKwh;
    const energyPerUnit = data.totalProduction > 0 ? data.energyUsage / data.totalProduction : 0;
    const energyForGoodUnits = energyPerUnit * data.goodProducts;
    const energyWasteKwh = energyPerUnit * data.defectiveProducts;
    const energyWasteCost = energyWasteKwh * pricePerKwh;
    const energyWastePercent = data.energyUsage > 0 ? (energyWasteKwh / data.energyUsage) * 100 : 0;

    return {
        energyPerUnit: roundToTwo(energyPerUnit),
        energyForGoodUnits: roundToTwo(energyForGoodUnits),
        energyWasteKwh: roundToTwo(energyWasteKwh),
        energyWasteCost: roundToTwo(energyWasteCost),
        energyWastePercent: roundToTwo(energyWastePercent)
    };
}

// Reliability simulation:
// MTBF = productive runtime / number of stops.
// MTTR = downtime or repair-window hours / number of stops.
function simulateReliabilityMetrics(machineStops, operationalHours, downtimeHours = 0) {
    const stops = Math.max(machineStops, 0);

    return {
        mtbf: stops > 0 ? roundToTwo(operationalHours / stops) : null,
        mttr: stops > 0 ? roundToTwo(downtimeHours / stops) : null,
        failureRate: operationalHours > 0 ? roundToTwo(stops / operationalHours) : 0,
        simulatedRepairHours: roundToTwo(downtimeHours)
    };
}

function calculateFinancialMetrics(data, energyWaste) {
    const revenue = data.goodProducts * data.unitSellingPrice;
    const productionCost = data.totalProduction * data.unitProductionCost;
    const grossProfit = revenue - productionCost;
    const lossFromDefects = data.defectiveProducts * data.unitSellingPrice;
    const profitMargin = revenue > 0 ? (grossProfit / revenue) * 100 : 0;
    const costOfPoorQuality = lossFromDefects + energyWaste.energyWasteCost;

    return {
        revenue: roundToTwo(revenue),
        productionCost: roundToTwo(productionCost),
        grossProfit: roundToTwo(grossProfit),
        lossFromDefects: roundToTwo(lossFromDefects),
        profitMargin: roundToTwo(profitMargin),
        costOfPoorQuality: roundToTwo(costOfPoorQuality)
    };
}

function buildOperationalTrends(data) {
    const t = getText();
    const labels = [t.period1, t.period2, t.period3, t.current];

    if (isZeroDashboardState(data)) {
        return {
            labels,
            energy: [0, 0, 0, 0],
            failures: [0, 0, 0, 0],
            workingHours: [0, 0, 0, 0]
        };
    }

    return {
        labels,
        energy: [
            roundToOne(data.energyUsage * 0.82),
            roundToOne(data.energyUsage * 1.08),
            roundToOne(data.energyUsage * 0.94),
            roundToOne(data.energyUsage)
        ],
        failures: [
            clamp(Math.max(data.machineFailures - 1, 0), 0, 12),
            clamp(data.machineFailures + 2, 0, 12),
            clamp(data.machineFailures + 1, 0, 12),
            data.machineFailures
        ],
        workingHours: [
            roundToOne(Math.max(data.workingHours - 1, 0)),
            roundToOne(data.workingHours),
            roundToOne(Math.max(data.workingHours - 0.5, 0)),
            roundToOne(data.workingHours)
        ]
    };
}

function renderTelemetry(metrics) {
    const t = getText();
    const previousValues = {};
    telemetryGrid.querySelectorAll("[data-metric-key]").forEach((element) => {
        previousValues[element.dataset.metricKey] = Number(element.dataset.currentValue || 0);
    });

    telemetryGrid.innerHTML = telemetryCards.map((card) => {
        const health = getMetricHealth(card.key, metrics);
        const metricTitle = repairMojibakeText(getMetricTitle(card.key));
        const metricSubtitle = repairMojibakeText(getMetricSubtitle(card.key));
        const healthLabel = repairMojibakeText(health.label);
        const metricTrend = repairMojibakeText(getMetricTrend(card.key, metrics));
        return `
        <article class="surface-card summary-card summary-card--${health.variant}" data-health="${health.variant}" data-metric-card="${card.key}" tabindex="0" aria-label="${metricTitle} details available on right click">
            <div class="summary-card__top">
                <div>
                    <p class="summary-card__label">${metricTitle}</p>
                    <strong class="summary-card__value" data-metric-key="${card.key}" data-format="${card.format}">0</strong>
                </div>
                <span class="summary-card__icon" aria-hidden="true"><span>${card.icon}</span></span>
            </div>
            <p class="summary-card__meta">${metricSubtitle}</p>
            <div class="summary-card__footer">
                <span class="summary-card__health">${healthLabel}</span>
                <span class="summary-card__trend">${metricTrend}</span>
                <span class="summary-card__track"><i data-progress-key="${card.key}"></i></span>
            </div>
        </article>
    `;
    }).join("");

    telemetryGrid.querySelectorAll("[data-metric-key]").forEach((element) => {
        const key = element.dataset.metricKey;
        animateValue(element, metrics[key], element.dataset.format, previousValues[key] || 0);
    });

    const progressValues = {
        totalProduction: metrics.totalProduction === 0 ? 0 : 100,
        goodProducts: metrics.qualityRate,
        defectiveProducts: metrics.defectiveProducts === 0 ? 0 : Math.max(metrics.defectRate, 10),
        oee: metrics.oee,
        availability: metrics.availability,
        performance: metrics.performance,
        qualityRate: metrics.qualityRate,
        defectRate: metrics.defectiveProducts === 0 ? 0 : clamp(metrics.defectRate * 2, 0, 100),
        workingHours: metrics.workingHours > 0 ? clamp(metrics.workingHours * 10, 0, 100) : 0,
        productionPerHour: metrics.productionPerHour > 0 ? clamp(metrics.productionPerHour, 0, 100) : 0,
        energyUsage: metrics.energyUsage > 0 && metrics.totalProduction > 0 ? clamp((metrics.energyUsage / Math.max(metrics.totalProduction, 1)) * 100, 0, 100) : 0,
        energyForGoodUnits: metrics.energyUsage > 0 ? clamp((metrics.energyForGoodUnits / metrics.energyUsage) * 100, 0, 100) : 0,
        energyWasteKwh: metrics.energyUsage > 0 ? clamp(metrics.energyWastePercent * 2, 0, 100) : 0,
        energyWasteCost: metrics.energyWasteCost > 0 ? clamp(metrics.energyWasteCost * 1.2, 0, 100) : 0,
        machineFailures: metrics.machineFailures > 0 ? clamp(metrics.machineFailures * 12, 0, 100) : 0,
        failureRate: metrics.failureRate > 0 ? clamp(metrics.failureRate * 40, 0, 100) : 0,
        mtbf: metrics.mtbf > 0 ? clamp(metrics.mtbf * 12, 0, 100) : 0,
        mttr: metrics.mttr > 0 ? clamp(metrics.mttr * 55, 0, 100) : 0,
        revenue: metrics.revenue > 0 ? 100 : 0,
        productionCost: metrics.productionCost > 0 ? 75 : 0,
        grossProfit: metrics.grossProfit > 0 ? clamp(metrics.profitMargin, 10, 100) : 0,
        lossFromDefects: metrics.lossFromDefects > 0 ? 70 : 0,
        profitMargin: clamp(metrics.profitMargin, 0, 100),
        costOfPoorQuality: metrics.costOfPoorQuality > 0 ? 70 : 0
    };

    telemetryGrid.querySelectorAll("[data-progress-key]").forEach((element) => {
        const rawValue = progressValues[element.dataset.progressKey];
        const width = rawValue === 0 ? 0 : clamp(rawValue, 10, 100);
        element.style.setProperty("--progress", `${width}%`);
    });

    bindMetricCardContextMenus();
}

function bindMetricCardContextMenus() {
    telemetryGrid.querySelectorAll("[data-metric-card]").forEach((card) => {
        card.addEventListener("contextmenu", (event) => {
            event.preventDefault();
            showMetricDetailsPopup(card.dataset.metricCard, event.clientX, event.clientY);
        });

        card.addEventListener("keydown", (event) => {
            if (event.key === "ContextMenu" || (event.shiftKey && event.key === "F10")) {
                event.preventDefault();
                const rect = card.getBoundingClientRect();
                showMetricDetailsPopup(card.dataset.metricCard, rect.left + 24, rect.top + 24);
            }
        });
    });
}

function bindMetricPopupControls() {
    document.addEventListener("click", (event) => {
        const popup = document.querySelector(".metric-info-popup");
        const clickedMetricCard = event.target.closest?.("[data-metric-card]");

        if (popup && !popup.contains(event.target) && !clickedMetricCard) {
            closeMetricDetailsPopup();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMetricDetailsPopup();
        }
    });

    window.addEventListener("resize", closeMetricDetailsPopup);
}

function bindInputDetailButtons() {
    document.querySelectorAll("[data-input-detail]").forEach((button) => {
        button.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();
            showInputDetailPopup(button.dataset.inputDetail, button);
        });
    });

    document.addEventListener("click", (event) => {
        const popup = document.querySelector(".input-detail-popup");
        const clickedDetailButton = event.target.closest?.("[data-input-detail]");

        if (popup && !popup.contains(event.target) && !clickedDetailButton) {
            closeInputDetailPopup();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeInputDetailPopup();
        }
    });

    window.addEventListener("resize", closeInputDetailPopup);
}

function showInputDetailPopup(detailKey, anchor) {
    const detail = inputDetailContent[detailKey];

    if (!detail || !anchor) {
        return;
    }

    closeInputDetailPopup();

    const popup = document.createElement("aside");
    popup.className = "input-detail-popup";
    popup.setAttribute("role", "dialog");
    popup.setAttribute("aria-label", `${detail.titleEn} input explanation`);
    popup.innerHTML = `
        <button class="input-detail-popup__close" type="button" aria-label="Close input explanation">x</button>
        <div class="input-detail-popup__header">
            <p>${currentLanguage === "ar" ? "ط´ط±ط­ ط§ظ„ط­ظ‚ظ„" : "Input Details"}</p>
            <h3>${currentLanguage === "ar" ? detail.titleAr : detail.titleEn}</h3>
        </div>
        <div class="input-detail-popup__grid">
            <section class="input-detail-popup__block input-detail-popup__block--ar" dir="rtl" lang="ar">
                <h4>${detail.titleAr}</h4>
                <p>${detail.arabic}</p>
            </section>
            <section class="input-detail-popup__block" lang="en">
                <h4>${detail.titleEn}</h4>
                <p>${detail.english}</p>
            </section>
        </div>
    `;

    document.body.appendChild(popup);
    popup.querySelector(".input-detail-popup__close").addEventListener("click", closeInputDetailPopup);
    positionInputDetailPopup(popup, anchor);
}

function positionInputDetailPopup(popup, anchor) {
    const anchorRect = anchor.getBoundingClientRect();
    const popupRect = popup.getBoundingClientRect();
    const safeGap = 14;
    const preferredTop = anchorRect.bottom + 10;
    const top = Math.min(window.innerHeight - popupRect.height - safeGap, Math.max(safeGap, preferredTop));
    const left = Math.min(window.innerWidth - popupRect.width - safeGap, Math.max(safeGap, anchorRect.left));

    popup.style.top = `${top}px`;
    popup.style.left = `${left}px`;
}

function closeInputDetailPopup() {
    document.querySelector(".input-detail-popup")?.remove();
}

function showMetricDetailsPopup(metricKey, clientX, clientY) {
    const detail = getMetricDetail(metricKey);
    const card = telemetryCards.find((item) => item.key === metricKey);

    if (!detail || !card) {
        return;
    }

    closeMetricDetailsPopup();

    const repairedDetail = repairCopyTree({ ...detail });
    const popupCopy = currentLanguage === "ar"
        ? {
            title: "تفاصيل المؤشر",
            english: "الشرح بالإنجليزية",
            formula: "المعادلة",
            tip: "نصيحة عملية",
            arabic: "الشرح بالعربي",
            formulaPrefix: "المعادلة:",
            tipPrefix: "نصيحة عملية:",
            close: "إغلاق شرح المؤشر"
        }
        : {
            title: "Metric Details",
            english: "English Explanation",
            formula: "Formula",
            tip: "Practical Tip",
            arabic: "Arabic Explanation",
            formulaPrefix: "Formula:",
            tipPrefix: "Practical Tip:",
            close: "Close metric explanation"
        };
    const metrics = currentMetrics || buildMetrics(currentDashboardData);
    const value = formatMetric(metrics[metricKey], card.format, false);
    const popup = document.createElement("aside");
    popup.className = "metric-info-popup";
    popup.setAttribute("role", "dialog");
    popup.setAttribute("aria-label", `${repairedDetail.name} ${popupCopy.title}`);
    popup.innerHTML = `
        <button class="metric-info-popup__close" type="button" aria-label="${popupCopy.close}">&times;</button>
        <div class="metric-info-popup__header">
            <span class="metric-info-popup__code">${repairedDetail.code}</span>
            <div>
                <p class="metric-info-popup__eyebrow">${popupCopy.title}</p>
                <h3>${repairedDetail.name}</h3>
                <strong>${value}</strong>
            </div>
        </div>
        <section class="metric-info-popup__section">
            <h4>${popupCopy.english}</h4>
            <p>${repairedDetail.english}</p>
        </section>
        <section class="metric-info-popup__section">
            <h4>${popupCopy.formula}</h4>
            <p class="metric-info-popup__formula">${repairedDetail.formula}</p>
        </section>
        <section class="metric-info-popup__section">
            <h4>${popupCopy.tip}</h4>
            <p>${repairedDetail.tip}</p>
        </section>
        <section class="metric-info-popup__section metric-info-popup__arabic" dir="rtl" lang="ar">
            <h4>${popupCopy.arabic}</h4>
            <p><strong>${repairedDetail.arabicTitle} (${repairedDetail.code})</strong></p>
            <p>${repairedDetail.arabic}</p>
            <p><strong>${popupCopy.formulaPrefix}</strong> ${repairedDetail.arabicFormula}</p>
            <p><strong>${popupCopy.tipPrefix}</strong> ${repairedDetail.arabicTip}</p>
        </section>
    `;

    document.body.appendChild(popup);
    popup.querySelector(".metric-info-popup__close").addEventListener("click", closeMetricDetailsPopup);
    positionMetricDetailsPopup(popup, clientX, clientY);
}

function getMetricDetail(metricKey) {
    const card = telemetryCards.find((item) => item.key === metricKey);
    const formulas = {
        revenue: "Revenue = Good Products x Unit Selling Price",
        productionCost: "Production Cost = Total Production x Unit Production Cost",
        grossProfit: "Gross Profit = Revenue - Production Cost",
        lossFromDefects: "Loss from Defects = Defective Products x Unit Selling Price",
        profitMargin: "Profit Margin = Gross Profit / Revenue x 100",
        costOfPoorQuality: "Cost of Poor Quality = Loss from Defects + Waste Cost"
    };
    const financialText = getFinancialText();
    const arabicFormulas = {
        revenue: financialText.revenueFormula,
        productionCost: financialText.productionCostFormula,
        grossProfit: financialText.grossProfitFormula,
        lossFromDefects: financialText.lossFromDefectsFormula,
        profitMargin: financialText.profitMarginFormula,
        costOfPoorQuality: financialText.costOfPoorQualityFormula
    };

    const financialDetails = {
        revenue: {
            english: "Revenue measures the money generated from good products only, because defective units should not be treated as sellable output. It matters because it connects shop-floor quality directly to business income. Operators and managers use it to see whether production is creating financial value, not just unit volume.",
            tip: "If revenue is low, increase good output first before increasing total output."
        },
        productionCost: {
            english: "Production Cost estimates how much money was spent to manufacture all produced units, including defective units. It matters because high output can still be unprofitable if the unit cost is too high. Engineers use it to compare process efficiency with financial targets.",
            tip: "If production cost is too high, review material usage, labor time, and energy-intensive steps."
        },
        grossProfit: {
            english: "Gross Profit shows the difference between sales revenue from good units and the cost of producing all units. It matters because it reveals whether the current production cycle is financially healthy. Managers use it to decide whether to scale production or investigate cost losses.",
            tip: "If gross profit is negative, reduce defects and unit cost before increasing production volume."
        },
        lossFromDefects: {
            english: "Loss from Defects estimates the sales value lost because defective units cannot be sold as good products. It matters because quality problems directly reduce potential revenue. Engineers use it to justify quality-control improvements using financial evidence.",
            tip: "If defect loss is high, isolate the defect source and inspect the current batch immediately."
        },
        profitMargin: {
            english: "Profit Margin measures the percentage of revenue that remains as gross profit after production cost. It matters because it shows whether the product is financially sustainable. Managers use it to compare product profitability and identify pricing or cost problems.",
            tip: "If profit margin is below 10%, review selling price, unit cost, and defect losses urgently."
        },
        costOfPoorQuality: {
            english: "Cost of Poor Quality combines lost sales from defective products with the energy cost wasted producing those defects. It matters because it shows the true financial impact of quality failure. Engineers use it to prioritize quality projects that reduce both scrap and energy waste.",
            tip: "If COPQ is high, fix the largest defect category before optimizing energy usage."
        }
    };

    if (financialDetails[metricKey]) {
        const localizedTitle = getMetricTitle(metricKey) || card.title;
        return {
            code: card.icon,
            name: localizedTitle,
            formula: formulas[metricKey],
            arabicTitle: localizedTitle,
            arabic: "ظٹظ‚ظٹط³ ظ‡ط°ط§ ط§ظ„ظ…ط¤ط´ط± ط§ظ„ط£ط«ط± ط§ظ„ظ…ط§ظ„ظٹ ط§ظ„ظ…ط¨ط§ط´ط± ظ„ط¨ظٹط§ظ†ط§طھ ط§ظ„ط¥ظ†طھط§ط¬ ط§ظ„ط­ط§ظ„ظٹط©طŒ ظˆظٹط±ط¨ط· ط¨ظٹظ† ط§ظ„ط¬ظˆط¯ط© ظˆط§ظ„طھظƒظ„ظپط© ظˆط§ظ„ط±ط¨ط­ظٹط© ط¯ط§ط®ظ„ ط§ظ„ظ…طµظ†ط¹. ط£ظ‡ظ…ظٹطھظ‡ ط£ظ†ظ‡ ظٹط³ط§ط¹ط¯ ط§ظ„ط¥ط¯ط§ط±ط© ظˆط§ظ„ظ…ظ‡ظ†ط¯ط³ظٹظ† ط¹ظ„ظ‰ ظپظ‡ظ… ظ‡ظ„ ط§ظ„ط¥ظ†طھط§ط¬ ط§ظ„ط­ط§ظ„ظٹ ظٹط­ظ‚ظ‚ ظ‚ظٹظ…ط© ظ…ط§ظ„ظٹط© ط£ظ… ظٹط³ط¨ط¨ ط®ط³ط§ط¦ط± ط¨ط³ط¨ط¨ ط§ظ„طھظƒظ„ظپط© ط£ظˆ ط§ظ„ط¹ظٹظˆط¨. ظٹط³طھط®ط¯ظ… ظپظٹ ط§طھط®ط§ط° ظ‚ط±ط§ط±ط§طھ طھط­ط³ظٹظ† ط§ظ„ط¬ظˆط¯ط©طŒ طھظ‚ظ„ظٹظ„ ط§ظ„طھظƒظ„ظپط©طŒ ط£ظˆ طھط¹ط¯ظٹظ„ ط®ط·ط© ط§ظ„ط¥ظ†طھط§ط¬.",
            arabicFormula: arabicFormulas[metricKey] || formulas[metricKey],
            arabicTip: "ط¥ط°ط§ ظƒط§ظ†طھ ط§ظ„ظ‚ظٹظ…ط© ط؛ظٹط± ط·ط¨ظٹط¹ظٹط©طŒ ط§ط¨ط¯ط£ ط¨ظ…ط±ط§ط¬ط¹ط© ط§ظ„ط¹ظٹظˆط¨ ظˆطھظƒظ„ظپط© ط§ظ„ظˆط­ط¯ط© ظˆط³ط¹ط± ط§ظ„ط¨ظٹط¹ ظ„ط£ظ† ظ‡ط°ظ‡ ط§ظ„ط¹ظˆط§ظ…ظ„ طھط¤ط«ط± ظ…ط¨ط§ط´ط±ط© ط¹ظ„ظ‰ ط§ظ„ط±ط¨ط­ظٹط©.",
            ...financialDetails[metricKey]
        };
    }

    const base = metricDetails[metricKey];
    if (!base) {
        return null;
    }

    return {
        ...base,
        formula: getMetricFormula(metricKey) || base.formula,
        arabicTitle: getArabicMetricTitle(metricKey),
        arabic: getArabicMetricDescription(metricKey),
        arabicFormula: getArabicMetricFormula(metricKey),
        arabicTip: getArabicMetricTip(metricKey)
    };
}

function getMetricFormula(metricKey) {
    return {
        totalProduction: "Total Production = Good Products + Defective Products + remaining produced units",
        goodProducts: "Good Products = Units that passed quality inspection",
        defectiveProducts: "Defective Products = Units that failed inspection or require rework/scrap",
        oee: "OEE = Availability x Performance x Quality Rate / 10000",
        availability: "Availability = (Working Hours - Planned Downtime) / Working Hours x 100",
        performance: "Performance = (Total Production x Ideal Cycle Time) / (Working Hours x 3600) x 100",
        qualityRate: "Quality Rate = Good Products / Total Production x 100",
        energyForGoodUnits: "Energy Good = Total Energy x (Good Products / Total Production)",
        energyWasteKwh: "Energy Waste = Total Energy x (Defective Products / Total Production)",
        energyWasteCost: "Waste Cost = Energy Waste x Energy Cost per kWh",
        mtbf: "MTBF = Working Hours / Machine Failures; if failures = 0, MTBF = N/A",
        mttr: "MTTR = Planned Downtime / Machine Failures; if failures = 0, MTTR = N/A"
    }[metricKey];
}

function getArabicMetricTitle(metricKey) {
    return {
        totalProduction: "ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط¥ظ†طھط§ط¬",
        goodProducts: "ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط©",
        defectiveProducts: "ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ظ…ط¹ظٹط¨ط©",
        oee: "ظپط¹ط§ظ„ظٹط© ط§ظ„ظ…ط¹ط¯ط§طھ ط§ظ„ظƒظ„ظٹط©",
        availability: "ط§ظ„ط¥طھط§ط­ط©",
        performance: "ط§ظ„ط£ط¯ط§ط،",
        qualityRate: "ظ…ط¹ط¯ظ„ ط§ظ„ط¬ظˆط¯ط©",
        energyForGoodUnits: "ط·ط§ظ‚ط© ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط©",
        energyWasteKwh: "ظ‡ط¯ط± ط§ظ„ط·ط§ظ‚ط©",
        energyWasteCost: "طھظƒظ„ظپط© ظ‡ط¯ط± ط§ظ„ط·ط§ظ‚ط©",
        mtbf: "ظ…طھظˆط³ط· ط§ظ„ط²ظ…ظ† ط¨ظٹظ† ط§ظ„ط£ط¹ط·ط§ظ„",
        mttr: "ظ…طھظˆط³ط· ط²ظ…ظ† ط§ظ„ط¥طµظ„ط§ط­"
    }[metricKey] || getMetricTitle(metricKey);
}

function getArabicMetricDescription(metricKey) {
    return {
        totalProduction: "ظٹظ‚ظٹط³ ظ‡ط°ط§ ط§ظ„ظ…ط¤ط´ط± ط¥ط¬ظ…ط§ظ„ظٹ ط¹ط¯ط¯ ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„طھظٹ طھظ… طھطµظ†ظٹط¹ظ‡ط§ ط®ظ„ط§ظ„ ظپطھط±ط© ط§ظ„طھط´ط؛ظٹظ„. ط£ظ‡ظ…ظٹطھظ‡ ط£ظ†ظ‡ ظٹظˆط¶ط­ ط­ط¬ظ… ط§ظ„ط¥ظ†طھط§ط¬ ط§ظ„ظپط¹ظ„ظٹ ظˆظٹط³ط§ط¹ط¯ ط§ظ„ظ…ط´ط؛ظ„ظٹظ† ظˆط§ظ„ظ…ظ‡ظ†ط¯ط³ظٹظ† ط¹ظ„ظ‰ ظ…ظ‚ط§ط±ظ†ط© ط§ظ„ط¥ظ†طھط§ط¬ ط¨ط§ظ„ظ‡ط¯ظپ ط§ظ„ظ…ط®ط·ط· ظˆطھط­ظ„ظٹظ„ طھط£ط«ظٹط± ط§ظ„طھظˆظ‚ظپط§طھ ط£ظˆ ط¨ط·ط، ط§ظ„طھط´ط؛ظٹظ„.",
        goodProducts: "ظٹظ‚ظٹط³ ط¹ط¯ط¯ ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„طھظٹ ط§ط¬طھط§ط²طھ ظپط­طµ ط§ظ„ط¬ظˆط¯ط© ظˆطھط¹طھط¨ط± طµط§ظ„ط­ط© ظ„ظ„ط¨ظٹط¹ ط£ظˆ ط§ظ„ط§ط³طھط®ط¯ط§ظ…. ط£ظ‡ظ…ظٹطھظ‡ ط£ظ†ظ‡ ظٹظˆط¶ط­ ظ…ظ‚ط¯ط§ط± ط§ظ„ط¥ظ†طھط§ط¬ ط§ظ„ط°ظٹ طھط­ظˆظ„ ط¥ظ„ظ‰ ظ‚ظٹظ…ط© ظپط¹ظ„ظٹط© ظˆظ„ظٹط³ ظ…ط¬ط±ط¯ ط¹ط¯ط¯ ظˆط­ط¯ط§طھ ظ…ظ†طھط¬ط©.",
        defectiveProducts: "ظٹظ‚ظٹط³ ط¹ط¯ط¯ ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„طھظٹ ظپط´ظ„طھ ظپظٹ ظپط­طµ ط§ظ„ط¬ظˆط¯ط© ط£ظˆ طھط­طھط§ط¬ ط¥ظ„ظ‰ ط¥ط¹ط§ط¯ط© طھط´ط؛ظٹظ„ ط£ظˆ ط¥ظ‡ظ„ط§ظƒ. ط£ظ‡ظ…ظٹطھظ‡ ط£ظ†ظ‡ ظٹظƒط´ظپ ط®ط³ط§ط¦ط± ط§ظ„ظ…ظˆط§ط¯ ظˆط§ظ„ط·ط§ظ‚ط© ظˆط§ظ„ظˆظ‚طھ ط§ظ„ظ†ط§طھط¬ط© ط¹ظ† ط¶ط¹ظپ ط§ظ„ط¬ظˆط¯ط©.",
        oee: "ظٹظ‚ظٹط³ ظ…ط¤ط´ط± OEE ظپط¹ط§ظ„ظٹط© ط§ظ„ظ…ط¹ط¯ط§طھ ط§ظ„ظƒظ„ظٹط© ظ…ظ† ط®ظ„ط§ظ„ ط§ظ„ط¬ظ…ط¹ ط¨ظٹظ† ط§ظ„ط¥طھط§ط­ط© ظˆط§ظ„ط£ط¯ط§ط، ظˆط§ظ„ط¬ظˆط¯ط©. ط£ظ‡ظ…ظٹطھظ‡ ط£ظ†ظ‡ ظٹظˆط¶ط­ ظ‡ظ„ ط§ظ„ط®ط³ط§ط±ط© ط§ظ„ط£ط³ط§ط³ظٹط© ظ†ط§طھط¬ط© ط¹ظ† طھظˆظ‚ظپط§طھ ط£ظˆ ط¨ط·ط، طھط´ط؛ظٹظ„ ط£ظˆ ط¹ظٹظˆط¨ ظپظٹ ط§ظ„ظ…ظ†طھط¬.",
        availability: "طھظ‚ظٹط³ ط§ظ„ط¥طھط§ط­ط© ظ†ط³ط¨ط© ظˆظ‚طھ ط§ظ„ط¹ظ…ظ„ ط§ظ„ط°ظٹ ظƒط§ظ†طھ ظپظٹظ‡ ط§ظ„ظ…ط¹ط¯ط§طھ طھط¹ظ…ظ„ ظپط¹ظ„ظٹظ‹ط§ ط¨ط¹ط¯ ط§ط³طھط¨ط¹ط§ط¯ ط§ظ„طھظˆظ‚ظپ ط§ظ„ظ…ط®ط·ط·. ط£ظ‡ظ…ظٹطھظ‡ط§ ط£ظ†ظ‡ط§ طھظˆط¶ط­ ط£ط«ط± ط§ظ„طھظˆظ‚ظپط§طھ ط¹ظ„ظ‰ ظ‚ط¯ط±ط© ط§ظ„ظ…طµظ†ط¹ ط¹ظ„ظ‰ ط§ظ„ط¥ظ†طھط§ط¬.",
        performance: "ظٹظ‚ظٹط³ ط§ظ„ط£ط¯ط§ط، ظ…ط¯ظ‰ ط§ظ‚طھط±ط§ط¨ ط³ط±ط¹ط© ط§ظ„ط¥ظ†طھط§ط¬ ط§ظ„ظپط¹ظ„ظٹط© ظ…ظ† ط§ظ„ط³ط±ط¹ط© ط§ظ„ظ…ط«ط§ظ„ظٹط© ط¨ظ†ط§ط،ظ‹ ط¹ظ„ظ‰ ط²ظ…ظ† ط§ظ„ط¯ظˆط±ط©. ط£ظ‡ظ…ظٹطھظ‡ ط£ظ†ظ‡ ظٹظƒط´ظپ ط§ظ„ط®ط³ط§ط¦ط± ط§ظ„ظ†ط§طھط¬ط© ط¹ظ† ط§ظ„ط¨ط·ط، ظˆط§ظ„طھظˆظ‚ظپط§طھ ط§ظ„طµط؛ظٹط±ط© ط­طھظ‰ ظ„ظˆ ظƒط§ظ†طھ ط§ظ„ظ…ط§ظƒظٹظ†ط© طھط¹ظ…ظ„.",
        qualityRate: "ظٹظ‚ظٹط³ ظ…ط¹ط¯ظ„ ط§ظ„ط¬ظˆط¯ط© ظ†ط³ط¨ط© ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط© ط¥ظ„ظ‰ ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط¥ظ†طھط§ط¬. ط£ظ‡ظ…ظٹطھظ‡ ط£ظ†ظ‡ ظٹظˆط¶ط­ ط¬ظˆط¯ط© ط§ظ„ظ…ط®ط±ط¬ط§طھ ظˆظٹط­ط¯ط¯ ظ…ظ‚ط¯ط§ط± ط§ظ„ط¥ظ†طھط§ط¬ ط§ظ„ظ‚ط§ط¨ظ„ ظ„ظ„ط¨ظٹط¹ ط£ظˆ ط§ظ„ط§ط³طھط®ط¯ط§ظ… ط¨ط¯ظˆظ† ط¥ط¹ط§ط¯ط© طھط´ط؛ظٹظ„.",
        energyForGoodUnits: "ظٹظ‚ظٹط³ ظ…ظ‚ط¯ط§ط± ط§ظ„ط·ط§ظ‚ط© ط§ظ„ظ…ط³طھط®ط¯ظ…ط© ظپظٹ ط¥ظ†طھط§ط¬ ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„ط¬ظٹط¯ط© ظپظ‚ط·. ط£ظ‡ظ…ظٹطھظ‡ ط£ظ†ظ‡ ظٹظپطµظ„ ط§ظ„ط·ط§ظ‚ط© ط§ظ„ظ…ظ†طھط¬ط© ظ„ظ„ظ‚ظٹظ…ط© ط§ظ„ظپط¹ظ„ظٹط© ط¹ظ† ط§ظ„ط·ط§ظ‚ط© ط§ظ„ظ…ظ‡ط¯ط±ط© ط¨ط³ط¨ط¨ ط§ظ„ط¹ظٹظˆط¨.",
        energyWasteKwh: "ظٹظ‚ظٹط³ ظ…ظ‚ط¯ط§ط± ط§ظ„ط·ط§ظ‚ط© ط§ظ„طھظٹ طھظ… ط§ط³طھظ‡ظ„ط§ظƒظ‡ط§ ظپظٹ ط¥ظ†طھط§ط¬ ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„ظ…ط¹ظٹط¨ط©. ط£ظ‡ظ…ظٹطھظ‡ ط£ظ†ظ‡ ظٹط±ط¨ط· ط¨ظٹظ† ظ…ط´ط§ظƒظ„ ط§ظ„ط¬ظˆط¯ط© ظˆط®ط³ط§ط¦ط± ط§ظ„ط·ط§ظ‚ط© ظˆط§ظ„ط§ط³طھط¯ط§ظ…ط©.",
        energyWasteCost: "ظٹظ‚ظٹط³ ط§ظ„طھظƒظ„ظپط© ط§ظ„ظ…ط§ظ„ظٹط© ظ„ظ„ط·ط§ظ‚ط© ط§ظ„ظ…ظ‡ط¯ط±ط© ظپظٹ ط¥ظ†طھط§ط¬ ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„ظ…ط¹ظٹط¨ط©. ط£ظ‡ظ…ظٹطھظ‡ ط£ظ†ظ‡ ظٹط­ظˆظ„ ظ‡ط¯ط± ط§ظ„ط·ط§ظ‚ط© ط¥ظ„ظ‰ ط±ظ‚ظ… ظ…ط§ظ„ظٹ ظˆط§ط¶ط­ ظٹط³ط§ط¹ط¯ ظپظٹ ط§طھط®ط§ط° ظ‚ط±ط§ط±ط§طھ ط§ظ„طھط­ط³ظٹظ†.",
        mtbf: "ظٹظ‚ظٹط³ ظ…طھظˆط³ط· ط§ظ„ط²ظ…ظ† ط¨ظٹظ† ط§ظ„ط£ط¹ط·ط§ظ„ ظˆظٹط¹ط¨ط± ط¹ظ† ظ…ظˆط«ظˆظ‚ظٹط© ط§ظ„ظ…ط¹ط¯ط§طھ. ظƒظ„ظ…ط§ ط²ط§ط¯طھ ط§ظ„ظ‚ظٹظ…ط© ط¯ظ„ ط°ظ„ظƒ ط¹ظ„ظ‰ ط£ظ† ط§ظ„ظ…ط§ظƒظٹظ†ط© طھط¹ظ…ظ„ ظ„ظپطھط±ط© ط£ط·ظˆظ„ ظ‚ط¨ظ„ ط­ط¯ظˆط« ط¹ط·ظ„.",
        mttr: "ظٹظ‚ظٹط³ ظ…طھظˆط³ط· ط²ظ…ظ† ط§ظ„ط¥طµظ„ط§ط­ ط¨ط¹ط¯ ط­ط¯ظˆط« ط§ظ„ط¹ط·ظ„. ظƒظ„ظ…ط§ ظ‚ظ„طھ ط§ظ„ظ‚ظٹظ…ط© ظƒط§ظ† ظپط±ظٹظ‚ ط§ظ„طµظٹط§ظ†ط© ط£ط³ط±ط¹ ظپظٹ ط¥ط¹ط§ط¯ط© ط§ظ„ط®ط· ط¥ظ„ظ‰ ط§ظ„طھط´ط؛ظٹظ„ ظˆطھظ‚ظ„ظٹظ„ ط§ظ„طھظˆظ‚ظپ."
    }[metricKey] || "ظٹظ‚ظٹط³ ظ‡ط°ط§ ط§ظ„ظ…ط¤ط´ط± ط¬ط§ظ†ط¨ظ‹ط§ ظ…ظ‡ظ…ظ‹ط§ ظ…ظ† ط£ط¯ط§ط، ط§ظ„ظ…طµظ†ط¹ ظˆظٹط³ط§ط¹ط¯ ظپظٹ ط§طھط®ط§ط° ظ‚ط±ط§ط±ط§طھ طھط´ط؛ظٹظ„ظٹط© ظ…ط¨ظ†ظٹط© ط¹ظ„ظ‰ ط§ظ„ط¨ظٹط§ظ†ط§طھ.";
}

function getArabicMetricFormula(metricKey) {
    return {
        totalProduction: "ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط¥ظ†طھط§ط¬ = ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط© + ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ظ…ط¹ظٹط¨ط© + ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„ظ…طھط¨ظ‚ظٹط© ط§ظ„ظ…ظ†طھط¬ط©",
        goodProducts: "ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط© = ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„طھظٹ ط§ط¬طھط§ط²طھ ظپط­طµ ط§ظ„ط¬ظˆط¯ط©",
        defectiveProducts: "ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ظ…ط¹ظٹط¨ط© = ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„طھظٹ ظپط´ظ„طھ ظپظٹ ط§ظ„ظپط­طµ ط£ظˆ طھط­طھط§ط¬ ط¥ظ„ظ‰ ط¥ط¹ط§ط¯ط© طھط´ط؛ظٹظ„ ط£ظˆ ط¥ظ‡ظ„ط§ظƒ",
        oee: "OEE = ط§ظ„ط¥طھط§ط­ط© أ— ط§ظ„ط£ط¯ط§ط، أ— ظ…ط¹ط¯ظ„ ط§ظ„ط¬ظˆط¯ط© أ· 10000",
        availability: "ط§ظ„ط¥طھط§ط­ط© = (ط³ط§ط¹ط§طھ ط§ظ„ط¹ظ…ظ„ - ط§ظ„طھظˆظ‚ظپ ط§ظ„ظ…ط®ط·ط·) أ· ط³ط§ط¹ط§طھ ط§ظ„ط¹ظ…ظ„ أ— 100",
        performance: "ط§ظ„ط£ط¯ط§ط، = (ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط¥ظ†طھط§ط¬ أ— ط²ظ…ظ† ط§ظ„ط¯ظˆط±ط© ط§ظ„ظ…ط«ط§ظ„ظٹ) أ· (ط³ط§ط¹ط§طھ ط§ظ„ط¹ظ…ظ„ أ— 3600) أ— 100",
        qualityRate: "ظ…ط¹ط¯ظ„ ط§ظ„ط¬ظˆط¯ط© = ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط© أ· ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط¥ظ†طھط§ط¬ أ— 100",
        energyForGoodUnits: "ط·ط§ظ‚ط© ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط© = ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط·ط§ظ‚ط© أ— (ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط© أ· ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط¥ظ†طھط§ط¬)",
        energyWasteKwh: "ظ‡ط¯ط± ط§ظ„ط·ط§ظ‚ط© = ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط·ط§ظ‚ط© أ— (ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ظ…ط¹ظٹط¨ط© أ· ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط¥ظ†طھط§ط¬)",
        energyWasteCost: "طھظƒظ„ظپط© ط§ظ„ظ‡ط¯ط± = ظ‡ط¯ط± ط§ظ„ط·ط§ظ‚ط© أ— طھظƒظ„ظپط© ط§ظ„ظƒظٹظ„ظˆظˆط§ط· ط³ط§ط¹ط©",
        mtbf: "MTBF = ط³ط§ط¹ط§طھ ط§ظ„ط¹ظ…ظ„ أ· ط¹ط¯ط¯ ط§ظ„ط£ط¹ط·ط§ظ„طŒ ظˆط¥ط°ط§ ظƒط§ظ† ط¹ط¯ط¯ ط§ظ„ط£ط¹ط·ط§ظ„ 0 طھظƒظˆظ† ط§ظ„ظ‚ظٹظ…ط© N/A",
        mttr: "MTTR = ط§ظ„طھظˆظ‚ظپ ط§ظ„ظ…ط®ط·ط· أ· ط¹ط¯ط¯ ط§ظ„ط£ط¹ط·ط§ظ„طŒ ظˆط¥ط°ط§ ظƒط§ظ† ط¹ط¯ط¯ ط§ظ„ط£ط¹ط·ط§ظ„ 0 طھظƒظˆظ† ط§ظ„ظ‚ظٹظ…ط© N/A"
    }[metricKey] || "ط§ظ„ظ…ط¹ط§ط¯ظ„ط© طھط¹طھظ…ط¯ ط¹ظ„ظ‰ ط·ط±ظٹظ‚ط© ط­ط³ط§ط¨ ط§ظ„ظ…ط¤ط´ط± ط¯ط§ط®ظ„ ظ„ظˆط­ط© ط§ظ„ظ‚ظٹط§ط³.";
}

function getArabicMetricTip(metricKey) {
    return {
        totalProduction: "ط¥ط°ط§ ظƒط§ظ† ط§ظ„ط¥ظ†طھط§ط¬ ط£ظ‚ظ„ ظ…ظ† ط§ظ„ظ…طھظˆظ‚ط¹طŒ ط§ظپط­طµ ط§ظ„طھظˆظ‚ظپط§طھ ظˆط³ط±ط¹ط© ط§ظ„طھط´ط؛ظٹظ„ ظˆطھظˆظپط± ط§ظ„ظ…ظˆط§ط¯.",
        goodProducts: "ط¥ط°ط§ ط§ظ†ط®ظپط¶ ط¹ط¯ط¯ ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط©طŒ ط±ظƒط² ط¹ظ„ظ‰ ظپط­طµ ط§ظ„ط¬ظˆط¯ط© ظˆط¥ط¹ط¯ط§ط¯ط§طھ ط§ظ„ط¹ظ…ظ„ظٹط©.",
        defectiveProducts: "ط¥ط°ط§ ط²ط§ط¯طھ ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ظ…ط¹ظٹط¨ط©طŒ ط§ط¹ط²ظ„ ط§ظ„ط¯ظپط¹ط© ط§ظ„ط­ط§ظ„ظٹط© ظˆط§ظپط­طµ ط³ط¨ط¨ ط§ظ„ط¹ظٹط¨ ط§ظ„ط£ظƒط«ط± طھظƒط±ط§ط±ظ‹ط§.",
        oee: "ط¥ط°ط§ ظƒط§ظ† OEE ظ…ظ†ط®ظپط¶ظ‹ط§طŒ ط§ط¨ط¯ط£ ط¨ط£ط¶ط¹ظپ ط¹ظ†طµط± ط¨ظٹظ† ط§ظ„ط¥طھط§ط­ط© ظˆط§ظ„ط£ط¯ط§ط، ظˆط§ظ„ط¬ظˆط¯ط©.",
        availability: "ط¥ط°ط§ ظƒط§ظ†طھ ط§ظ„ط¥طھط§ط­ط© ظ…ظ†ط®ظپط¶ط©طŒ ط±ط§ط¬ط¹ ط£ط³ط¨ط§ط¨ ط§ظ„طھظˆظ‚ظپ ظˆط³ط¬ظ„ط§طھ ط§ظ„طµظٹط§ظ†ط©.",
        performance: "ط¥ط°ط§ ظƒط§ظ† ط§ظ„ط£ط¯ط§ط، ظ…ظ†ط®ظپط¶ظ‹ط§طŒ ط§ظپط­طµ ط³ط±ط¹ط© ط§ظ„ط®ط· ظˆط§ظ„طھط؛ط°ظٹط© ظˆط§ظ„طھظˆظ‚ظپط§طھ ط§ظ„طµط؛ظٹط±ط©.",
        qualityRate: "ط¥ط°ط§ ط§ظ†ط®ظپط¶ ظ…ط¹ط¯ظ„ ط§ظ„ط¬ظˆط¯ط©طŒ ط·ط¨ظ‚ ظپط­طµظ‹ط§ ظ…ط¨ظƒط±ظ‹ط§ ظ‚ط¨ظ„ ط§ط³طھظ…ط±ط§ط± ط§ظ„ط¥ظ†طھط§ط¬ ط¨ظƒظ…ظٹط§طھ ظƒط¨ظٹط±ط©.",
        energyForGoodUnits: "ط¥ط°ط§ ط§ط±طھظپط¹طھ ط§ظ„ط·ط§ظ‚ط© ظ„ظƒظ„ ظˆط­ط¯ط© ط¬ظٹط¯ط©طŒ ظ‚ط§ط±ظ† ط§ظ„ط§ط³طھظ‡ظ„ط§ظƒ ط¨ط®ط· ط§ظ„ط£ط³ط§ط³ ط§ظ„طھط§ط±ظٹط®ظٹ.",
        energyWasteKwh: "ط¥ط°ط§ ط²ط§ط¯ ظ‡ط¯ط± ط§ظ„ط·ط§ظ‚ط©طŒ ط¹ط§ظ„ط¬ ظ…طµط¯ط± ط§ظ„ط¹ظٹظˆط¨ ط£ظˆظ„ظ‹ط§ ظ‚ط¨ظ„ طھط­ط³ظٹظ† ط§ظ„ط·ط§ظ‚ط©.",
        energyWasteCost: "ط¥ط°ط§ ط²ط§ط¯طھ طھظƒظ„ظپط© ط§ظ„ظ‡ط¯ط±طŒ ط§ط±ط¨ط· ط®ط·ط© طھط­ط³ظٹظ† ط§ظ„ط¬ظˆط¯ط© ط¨ط®ط·ط© طھظ‚ظ„ظٹظ„ ط§ظ„ط·ط§ظ‚ط©.",
        mtbf: "ط¥ط°ط§ ظƒط§ظ† MTBF ظ…ظ†ط®ظپط¶ظ‹ط§طŒ ظ†ظپط° طµظٹط§ظ†ط© ظˆظ‚ط§ط¦ظٹط© ط¹ظ„ظ‰ ط£ظƒط«ط± ط³ط¨ط¨ ط¹ط·ظ„ طھظƒط±ط§ط±ظ‹ط§.",
        mttr: "ط¥ط°ط§ ظƒط§ظ† MTTR ظ…ط±طھظپط¹ظ‹ط§طŒ ط­ط³ظ‘ظ† طھظˆظپط± ظ‚ط·ط¹ ط§ظ„ط؛ظٹط§ط± ظˆط³ط±ط¹ط© ط§ط³طھط¬ط§ط¨ط© ط§ظ„طµظٹط§ظ†ط©."
    }[metricKey] || "ط¥ط°ط§ ظƒط§ظ†طھ ط§ظ„ظ‚ظٹظ…ط© ط؛ظٹط± ط·ط¨ظٹط¹ظٹط©طŒ ظ‚ط§ط±ظ†ظ‡ط§ ط¨ط§ظ„ط­ط¯ظˆط¯ ط§ظ„ط¢ظ…ظ†ط© ظˆط¨ط§ظ„ط¨ظٹط§ظ†ط§طھ ط§ظ„طھط§ط±ظٹط®ظٹط© ظ‚ط¨ظ„ ط§طھط®ط§ط° ط§ظ„ظ‚ط±ط§ط±.";
}

function positionMetricDetailsPopup(popup, clientX, clientY) {
    const margin = 18;
    const rect = popup.getBoundingClientRect();
    const maxLeft = Math.max(margin, window.innerWidth - rect.width - margin);
    const maxTop = Math.max(margin, window.innerHeight - rect.height - margin);
    const left = clamp(clientX + 12, margin, maxLeft);
    const top = clamp(clientY + 12, margin, maxTop);

    popup.style.left = `${left}px`;
    popup.style.top = `${top}px`;
}

function closeMetricDetailsPopup() {
    document.querySelector(".metric-info-popup")?.remove();
}

function getMetricTrend(key, metrics) {
    if (isZeroDashboardState(currentDashboardData)) {
        return "â†’ STABLE";
    }

    const value = Number(metrics[key] ?? 0);

    if (["oee", "availability", "performance", "qualityRate", "profitMargin", "mtbf", "goodProducts", "revenue", "grossProfit"].includes(key)) {
        return value > 0 ? "â†‘ IMPROVING" : "â†’ STABLE";
    }

    if (["defectiveProducts", "energyWasteKwh", "energyWasteCost", "lossFromDefects", "costOfPoorQuality", "machineFailures", "mttr"].includes(key)) {
        return value > 0 ? "â†“ DECLINING" : "â†’ STABLE";
    }

    return "â†’ STABLE";
}

function getMetricHealth(key, metrics) {
    const t = getText();

    if (isZeroDashboardState(currentDashboardData)) {
        return { variant: "neutral", label: "ًںں، STABLE" };
    }

    if (key === "oee") {
        return statusByThreshold(metrics.oee, 85, 60);
    }

    if (key === "availability") {
        return statusByThreshold(metrics.availability, 90, 70);
    }

    if (key === "performance") {
        return statusByThreshold(metrics.performance, 95, 75);
    }

    if (key === "qualityRate") {
        return statusByThreshold(metrics.qualityRate, 98, 90);
    }

    if (key === "profitMargin") {
        return statusByThreshold(metrics.profitMargin, 30, 10);
    }

    if (key === "mtbf") {
        if (metrics.mtbf === null) return { variant: "neutral", label: "N/A" };
        return statusByThreshold(metrics.mtbf, 8, 3);
    }

    if (key === "defectRate" || key === "defectiveProducts") {
        if (metrics.defectRate >= 10) return { variant: "danger", label: "ًں”´ CRITICAL" };
        if (metrics.defectRate >= 3) return { variant: "warning", label: "ًںں، STABLE" };
        return { variant: "success", label: "ًںں¢ EXCELLENT" };
    }

    if (key === "machineFailures" || key === "failureRate") {
        if (metrics.machineFailures >= 5 || metrics.failureRate >= 0.7) return { variant: "danger", label: "ًں”´ CRITICAL" };
        if (metrics.machineFailures >= 2 || metrics.failureRate >= 0.25) return { variant: "warning", label: "ًںں، STABLE" };
        return { variant: "success", label: "ًںں¢ EXCELLENT" };
    }

    if (key === "energyForGoodUnits") {
        return { variant: "success", label: "ًںں¢ EXCELLENT" };
    }

    if (key === "energyUsage") {
        if (metrics.energyPerUnit > 0.55) return { variant: "danger", label: "ًں”´ CRITICAL" };
        if (metrics.energyPerUnit > 0.42) return { variant: "warning", label: "ًںں، STABLE" };
        return { variant: "success", label: "ًںں¢ EXCELLENT" };
    }

    if (key === "energyWasteKwh" || key === "energyWasteCost" || key === "lossFromDefects" || key === "costOfPoorQuality") {
        if (metrics.energyWastePercent >= 15 || metrics.costOfPoorQuality > metrics.grossProfit) return { variant: "danger", label: "ًں”´ CRITICAL" };
        if (metrics.energyWastePercent >= 8 || metrics.costOfPoorQuality > 0) return { variant: "warning", label: "ًںں، STABLE" };
        return { variant: "success", label: "ًںں¢ EXCELLENT" };
    }

    if (key === "mttr") {
        if (metrics.mttr === null) return { variant: "neutral", label: "N/A" };
        if (metrics.mttr <= 0.35) return { variant: "success", label: "ًںں¢ EXCELLENT" };
        if (metrics.mttr <= 1) return { variant: "warning", label: "ًںں، STABLE" };
        return { variant: "danger", label: "ًں”´ CRITICAL" };
    }

    if (key === "productionPerHour" || key === "goodProducts" || key === "revenue" || key === "grossProfit") {
        return metrics[key] > 0 ? { variant: "success", label: "ًںں¢ EXCELLENT" } : { variant: "info", label: "ًںں، STABLE" };
    }

    if (key === "productionCost") {
        return { variant: "warning", label: "ًںں، STABLE" };
    }

    return { variant: "neutral", label: "ًںں، STABLE" };
}

function statusByThreshold(value, excellentThreshold, stableThreshold) {
    if (value >= excellentThreshold) return { variant: "success", label: "ًںں¢ EXCELLENT" };
    if (value >= stableThreshold) return { variant: "warning", label: "ًںں، STABLE" };
    return { variant: "danger", label: "ًں”´ CRITICAL" };
}

function getLocalizedHealthLabel(variant) {
    if (currentLanguage === "ar") {
        return {
            success: "ظ…ظ…طھط§ط²",
            warning: "ظ…ط³طھظ‚ط±",
            danger: "ط­ط±ط¬",
            info: "ظ…ط³طھظ‚ط±",
            neutral: "ظ…ط³طھظ‚ط±"
        }[variant] || "ظ…ط³طھظ‚ط±";
    }

    return {
        success: "Excellent",
        warning: "Stable",
        danger: "Critical",
        info: "Stable",
        neutral: "Stable"
    }[variant] || "Stable";
}

function getMetricTrend(key, metrics) {
    const stable = currentLanguage === "ar" ? repairMojibakeText("ظ…ط³طھظ‚ط±") : "Stable";
    const improving = currentLanguage === "ar" ? repairMojibakeText("ظٹطھط­ط³ظ†") : "Improving";
    const declining = currentLanguage === "ar" ? repairMojibakeText("ظٹط­طھط§ط¬ ظ…طھط§ط¨ط¹ط©") : "Needs attention";

    if (isZeroDashboardState(currentDashboardData)) {
        return `→ ${stable}`;
    }

    const value = Number(metrics[key] ?? 0);

    if (["oee", "availability", "performance", "qualityRate", "profitMargin", "mtbf", "goodProducts", "revenue", "grossProfit"].includes(key)) {
        return value > 0 ? `↑ ${improving}` : `→ ${stable}`;
    }

    if (["defectiveProducts", "energyWasteKwh", "energyWasteCost", "lossFromDefects", "costOfPoorQuality", "machineFailures", "mttr"].includes(key)) {
        return value > 0 ? `↓ ${declining}` : `→ ${stable}`;
    }

    return `→ ${stable}`;
}

function getMetricHealth(key, metrics) {
    const withLabel = (variant) => ({ variant, label: getLocalizedHealthLabel(variant) });

    if (isZeroDashboardState(currentDashboardData)) return withLabel("neutral");
    if (key === "oee") return statusByThreshold(metrics.oee, 85, 60);
    if (key === "availability") return statusByThreshold(metrics.availability, 90, 70);
    if (key === "performance") return statusByThreshold(metrics.performance, 95, 75);
    if (key === "qualityRate") return statusByThreshold(metrics.qualityRate, 98, 90);
    if (key === "profitMargin") return statusByThreshold(metrics.profitMargin, 30, 10);
    if (key === "mtbf") return metrics.mtbf === null ? { variant: "neutral", label: "N/A" } : statusByThreshold(metrics.mtbf, 8, 3);
    if (key === "defectRate" || key === "defectiveProducts") return metrics.defectRate >= 10 ? withLabel("danger") : metrics.defectRate >= 3 ? withLabel("warning") : withLabel("success");
    if (key === "machineFailures" || key === "failureRate") return metrics.machineFailures >= 5 || metrics.failureRate >= 0.7 ? withLabel("danger") : metrics.machineFailures >= 2 || metrics.failureRate >= 0.25 ? withLabel("warning") : withLabel("success");
    if (key === "energyForGoodUnits") return withLabel("success");
    if (key === "energyUsage") return metrics.energyPerUnit > 0.55 ? withLabel("danger") : metrics.energyPerUnit > 0.42 ? withLabel("warning") : withLabel("success");
    if (key === "energyWasteKwh" || key === "energyWasteCost" || key === "lossFromDefects" || key === "costOfPoorQuality") {
        return metrics.energyWastePercent >= 15 || metrics.costOfPoorQuality > metrics.grossProfit ? withLabel("danger") : metrics.energyWastePercent >= 8 || metrics.costOfPoorQuality > 0 ? withLabel("warning") : withLabel("success");
    }
    if (key === "mttr") return metrics.mttr === null ? { variant: "neutral", label: "N/A" } : metrics.mttr <= 0.35 ? withLabel("success") : metrics.mttr <= 1 ? withLabel("warning") : withLabel("danger");
    if (key === "productionPerHour" || key === "goodProducts" || key === "revenue" || key === "grossProfit") return metrics[key] > 0 ? withLabel("success") : withLabel("info");
    if (key === "productionCost") return withLabel("warning");
    return withLabel("neutral");
}

function statusByThreshold(value, excellentThreshold, stableThreshold) {
    if (value >= excellentThreshold) return { variant: "success", label: getLocalizedHealthLabel("success") };
    if (value >= stableThreshold) return { variant: "warning", label: getLocalizedHealthLabel("warning") };
    return { variant: "danger", label: getLocalizedHealthLabel("danger") };
}

function getMetricTitle(key) {
    const t = getText();
    const f = getFinancialText();
    const titles = {
        totalProduction: t.totalProduction,
        goodProducts: t.goodProducts,
        defectiveProducts: currentLanguage === "ar" ? "ط§ظ„ظ…ط¹ظٹط¨ط©" : "Defective",
        oee: t.oee,
        availability: t.availability,
        performance: t.performance,
        qualityRate: t.qualityRate,
        efficiencyRate: currentLanguage === "ar" ? "ظ…ط¹ط¯ظ„ ط§ظ„ظƒظپط§ط،ط©" : "Efficiency Rate",
        defectRate: currentLanguage === "ar" ? "ظ…ط¹ط¯ظ„ ط§ظ„ط¹ظٹظˆط¨" : "Defect Rate",
        workingHours: t.workingHours,
        productionPerHour: currentLanguage === "ar" ? "ط§ظ„ط¥ظ†طھط§ط¬ / ط³ط§ط¹ط©" : "Production / Hr",
        energyUsage: currentLanguage === "ar" ? "ط§ط³طھظ‡ظ„ط§ظƒ ط§ظ„ط·ط§ظ‚ط©" : "Energy Usage",
        energyForGoodUnits: currentLanguage === "ar" ? "ط·ط§ظ‚ط© ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ط¬ظٹط¯ط©" : "Energy Good",
        energyWasteKwh: t.energyWaste,
        energyWasteCost: t.wasteCost,
        machineFailures: t.machineFailures,
        failureRate: currentLanguage === "ar" ? "ظ…ط¹ط¯ظ„ ط§ظ„ط£ط¹ط·ط§ظ„" : "Failure Rate",
        mtbf: t.mtbf,
        mttr: t.mttr,
        revenue: f.revenue,
        productionCost: f.productionCost,
        grossProfit: f.grossProfit,
        lossFromDefects: f.lossFromDefects,
        profitMargin: f.profitMargin,
        costOfPoorQuality: f.costOfPoorQuality
    };

    return titles[key] || key;
}

function getMetricSubtitle(key) {
    if (currentLanguage === "ar") {
        return {
            totalProduction: "ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„ظ…طµظ†ط¹ط©",
            goodProducts: "ط§ط¬طھط§ط²طھ ظپط­طµ ط§ظ„ط¬ظˆط¯ط©",
            defectiveProducts: "ظپط´ظ„طھ ظپظٹ ط§ظ„ط¬ظˆط¯ط©",
            oee: "ط§ظ„ط¥طھط§ط­ط© أ— ط§ظ„ط£ط¯ط§ط، أ— ط§ظ„ط¬ظˆط¯ط©",
            availability: "ظˆظ‚طھ ط§ظ„طھط´ط؛ظٹظ„ ظ…ظ‚ط§ط¨ظ„ ط§ظ„ظˆظ‚طھ ط§ظ„ظ…ط¬ط¯ظˆظ„",
            performance: "ط§ظ„ط³ط±ط¹ط© ط§ظ„ظپط¹ظ„ظٹط© ظ…ظ‚ط§ط¨ظ„ ط§ظ„ط¯ظˆط±ط© ط§ظ„ظ…ط«ط§ظ„ظٹط©",
            qualityRate: "ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„ط¬ظٹط¯ط© ظ…ظ‚ط§ط¨ظ„ ط§ظ„ط¥ط¬ظ…ط§ظ„ظٹ",
            efficiencyRate: "ط§ظ„ط¬ظٹط¯ ظ…ظ‚ط§ط¨ظ„ ط§ظ„ط¥ط¬ظ…ط§ظ„ظٹ",
            defectRate: "ط§ظ„ظ…ط¹ظٹط¨ ظ…ظ‚ط§ط¨ظ„ ط§ظ„ط¥ط¬ظ…ط§ظ„ظٹ",
            workingHours: "ظˆظ‚طھ ط§ظ„طھط´ط؛ظٹظ„",
            productionPerHour: "ظˆط­ط¯ط§طھ ظ„ظƒظ„ ط³ط§ط¹ط©",
            energyUsage: "ط§ظ„ط·ط§ظ‚ط© ط§ظ„ظ…ط³طھظ‡ظ„ظƒط©",
            energyForGoodUnits: "ط·ط§ظ‚ط© ظ…ط³طھط®ط¯ظ…ط© ظ„ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ظ…ظ‚ط¨ظˆظ„ط©",
            energyWasteKwh: "ط·ط§ظ‚ط© ط§ط³طھظڈظ‡ظ„ظƒطھ ظپظٹ ظˆط­ط¯ط§طھ ظ…ط¹ظٹط¨ط©",
            energyWasteCost: "طھظƒظ„ظپط© طھظ‚ط¯ظٹط±ظٹط© ظ„ظ‡ط¯ط± ط§ظ„ط·ط§ظ‚ط©",
            machineFailures: "طھظˆظ‚ظپط§طھ ظ…ط³ط¬ظ„ط©",
            failureRate: "ط£ط¹ط·ط§ظ„ ظ„ظƒظ„ ط³ط§ط¹ط©",
            mtbf: "ظ…طھظˆط³ط· ط§ظ„ظˆظ‚طھ ط¨ظٹظ† ط§ظ„ط£ط¹ط·ط§ظ„",
            mttr: "ظ…طھظˆط³ط· ط²ظ…ظ† ط§ظ„ط¥طµظ„ط§ط­"
        }[key];
    }

    const subtitles = {
        oee: "Availability x Performance x Quality",
        availability: "Runtime vs scheduled time",
        performance: "Actual speed vs ideal cycle",
        qualityRate: "Good units vs total units",
        energyWasteKwh: "kWh consumed by defective units",
        energyForGoodUnits: "kWh used for accepted units",
        energyWasteCost: "Estimated cost of defect energy",
        mtbf: "Mean time between failures",
        mttr: "Mean time to repair"
    };

    return subtitles[key] || telemetryCards.find((card) => card.key === key)?.subtitle || "";
}

function getMetricSubtitle(key) {
    const f = getFinancialText();
    const financialSubtitles = {
        revenue: f.revenueSubtitle,
        productionCost: f.productionCostSubtitle,
        grossProfit: f.grossProfitSubtitle,
        lossFromDefects: f.lossFromDefectsSubtitle,
        energyWasteCost: f.wasteEnergyCostSubtitle,
        profitMargin: f.profitMarginSubtitle,
        costOfPoorQuality: f.costOfPoorQualitySubtitle
    };

    if (financialSubtitles[key]) {
        return financialSubtitles[key];
    }

    if (currentLanguage === "ar") {
        return {
            totalProduction: "ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„ظ…طµظ†ط¹ط©",
            goodProducts: "ط§ط¬طھط§ط²طھ ظپط­طµ ط§ظ„ط¬ظˆط¯ط©",
            defectiveProducts: "ظپط´ظ„طھ ظپظٹ ظپط­طµ ط§ظ„ط¬ظˆط¯ط©",
            oee: "ط§ظ„ط¥طھط§ط­ط© أ— ط§ظ„ط£ط¯ط§ط، أ— ط§ظ„ط¬ظˆط¯ط©",
            availability: "ظˆظ‚طھ ط§ظ„طھط´ط؛ظٹظ„ ظ…ظ‚ط§ط¨ظ„ ط§ظ„ظˆظ‚طھ ط§ظ„ظ…ط¬ط¯ظˆظ„",
            performance: "ط§ظ„ط³ط±ط¹ط© ط§ظ„ظپط¹ظ„ظٹط© ظ…ظ‚ط§ط¨ظ„ ط§ظ„ط¯ظˆط±ط© ط§ظ„ظ…ط«ط§ظ„ظٹط©",
            qualityRate: "ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„ط¬ظٹط¯ط© ظ…ظ‚ط§ط¨ظ„ ط§ظ„ط¥ط¬ظ…ط§ظ„ظٹ",
            efficiencyRate: "ط§ظ„ط¬ظٹط¯ ظ…ظ‚ط§ط¨ظ„ ط§ظ„ط¥ط¬ظ…ط§ظ„ظٹ",
            defectRate: "ط§ظ„ظ…ط¹ظٹط¨ ظ…ظ‚ط§ط¨ظ„ ط§ظ„ط¥ط¬ظ…ط§ظ„ظٹ",
            workingHours: "ظˆظ‚طھ ط§ظ„طھط´ط؛ظٹظ„",
            productionPerHour: "ظˆط­ط¯ط§طھ ظ„ظƒظ„ ط³ط§ط¹ط©",
            energyUsage: "ط§ظ„ط·ط§ظ‚ط© ط§ظ„ظ…ط³طھظ‡ظ„ظƒط©",
            energyForGoodUnits: "ط·ط§ظ‚ط© ظ…ط³طھط®ط¯ظ…ط© ظ„ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ظ…ظ‚ط¨ظˆظ„ط©",
            energyWasteKwh: "ط·ط§ظ‚ط© ط§ط³طھظ‡ظ„ظƒطھ ظپظٹ ظˆط­ط¯ط§طھ ظ…ط¹ظٹط¨ط©",
            machineFailures: "طھظˆظ‚ظپط§طھ ظ…ط³ط¬ظ„ط©",
            failureRate: "ط£ط¹ط·ط§ظ„ ظ„ظƒظ„ ط³ط§ط¹ط©",
            mtbf: "ظ…طھظˆط³ط· ط§ظ„ظˆظ‚طھ ط¨ظٹظ† ط§ظ„ط£ط¹ط·ط§ظ„",
            mttr: "ظ…طھظˆط³ط· ط²ظ…ظ† ط§ظ„ط¥طµظ„ط§ط­"
        }[key] || "";
    }

    const subtitles = {
        oee: "Availability x Performance x Quality",
        availability: "Runtime vs scheduled time",
        performance: "Actual speed vs ideal cycle",
        qualityRate: "Good units vs total units",
        energyWasteKwh: "kWh consumed by defective units",
        energyForGoodUnits: "kWh used for accepted units",
        energyWasteCost: "Estimated cost of defect energy",
        mtbf: "Mean time between failures",
        mttr: "Mean time to repair"
    };

    return subtitles[key] || telemetryCards.find((card) => card.key === key)?.subtitle || "";
}

function startAdvisorQuestionFlow(metrics) {
    pendingRecommendationMetrics = metrics;
    advisorFlowActive = true;
    conversationAnswers = [];
    currentQuestionIndex = 0;
    latestRecommendations = [];
    recommendationsList.innerHTML = "";
    questionChatLog.innerHTML = "";
    recommendationLoading.hidden = true;
    showAdvisorQuestion();
}

function showAdvisorQuestion() {
    const question = advisorQuestions[currentQuestionIndex];
    if (!question) {
        finishAdvisorQuestionFlow();
        return;
    }

    questionProgress.textContent = formatQuestionProgress();
    appendChatBubble("system", getQuestionText(question));
    renderQuestionOptions(question);
}

function renderQuestionOptions(question) {
    questionOptions.innerHTML = question.options.map((option) => `
        <button class="question-option" type="button" data-question-id="${question.id}" data-option-value="${option.value}" data-option-label="${getOptionLabel(option)}">
            ${getOptionLabel(option)}
        </button>
    `).join("");

    questionOptions.querySelectorAll(".question-option").forEach((button) => {
        button.addEventListener("click", () => handleAdvisorAnswer(button, question));
    });
}

function handleAdvisorAnswer(button, question) {
    const answerLabel = button.dataset.optionLabel;
    const answerValue = button.dataset.optionValue;

    questionOptions.querySelectorAll(".question-option").forEach((optionButton) => {
        optionButton.disabled = true;
        optionButton.classList.toggle("is-selected", optionButton === button);
    });

    appendChatBubble("user", answerLabel);
    conversationAnswers.push({
        id: question.id,
        questionText: getQuestionText(question),
        answerValue,
        answerLabel
    });

    currentQuestionIndex += 1;

    window.setTimeout(() => {
        questionOptions.innerHTML = "";
        if (currentQuestionIndex < advisorQuestions.length) {
            showAdvisorQuestion();
        } else {
            finishAdvisorQuestionFlow();
        }
    }, 360);
}

async function finishAdvisorQuestionFlow() {
    advisorFlowActive = false;
    questionProgress.textContent = getText().recommendationsReady;
    questionOptions.innerHTML = "";
    recommendationLoading.hidden = false;

    await new Promise((resolve) => window.setTimeout(resolve, 650));
    const recommendations = await requestAdvisorRecommendations(pendingRecommendationMetrics, conversationAnswers);
    latestRecommendations = recommendations;
    recommendationLoading.hidden = true;
    renderRecommendationCards(recommendations);
    saveAdvisorSessionToDatabase(pendingRecommendationMetrics, conversationAnswers, recommendations);
}

async function requestAdvisorRecommendations(metrics, answers) {
    const fallbackRecommendations = buildFallbackAdvisorRecommendations(metrics, answers);

    try {
        const endpoint = window.location.protocol === "file:"
            ? "http://localhost:3000/api/ai-recommendations"
            : "/api/ai-recommendations";
        const controller = new AbortController();
        const timeoutId = window.setTimeout(() => controller.abort(), 35_000);
        let response;

        try {
            response = await fetch(endpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    prompt: buildAdvisorPrompt(metrics, answers),
                    telemetry: buildAdvisorTelemetryPayload(metrics),
                    answers,
                    language: currentLanguage
                }),
                signal: controller.signal
            });
        } finally {
            window.clearTimeout(timeoutId);
        }

        if (!response.ok) {
            throw new Error(`Gemini endpoint returned ${response.status}`);
        }

        const data = await response.json();
        return normalizeAiRecommendations(data.text || data.recommendations || data);
    } catch (error) {
        console.warn("Gemini recommendations unavailable. Using local fallback.", error);
        return fallbackRecommendations;
    }
}

function buildAdvisorTelemetryPayload(metrics) {
    return {
        inputData: { ...currentDashboardData },
        production: {
            totalProduction: metrics.totalProduction,
            goodProducts: metrics.goodProducts,
            defectiveProducts: metrics.defectiveProducts,
            productionPerHour: metrics.productionPerHour,
            qualityRate: metrics.qualityRate,
            defectRate: metrics.defectRate
        },
        oeeComponents: {
            availability: metrics.availability,
            performance: metrics.performance,
            quality: metrics.qualityRate,
            oee: metrics.oee
        },
        energy: {
            energyConsumptionKwh: metrics.energyUsage,
            energyGoodKwh: metrics.energyForGoodUnits,
            energyWasteKwh: metrics.energyWasteKwh,
            energyWasteCost: metrics.energyWasteCost,
            energyWastePercent: metrics.energyWastePercent
        },
        financial: {
            revenue: metrics.revenue,
            productionCost: metrics.productionCost,
            grossProfit: metrics.grossProfit,
            lossFromDefects: metrics.lossFromDefects,
            profitMargin: metrics.profitMargin,
            costOfPoorQuality: metrics.costOfPoorQuality
        },
        reliability: {
            mtbf: metrics.mtbf,
            mttr: metrics.mttr,
            machineFailures: metrics.machineFailures,
            failureRate: metrics.failureRate
        },
        operationalContext: {
            workingHours: metrics.workingHours,
            plannedDowntime: metrics.plannedDowntime,
            idealCycleTime: metrics.idealCycleTime,
            productName: metrics.productName,
            unitSellingPrice: metrics.unitSellingPrice,
            unitProductionCost: metrics.unitProductionCost,
            energyCostPerKwh: metrics.energyCostPerKwh
        }
    };
}

function buildAdvisorPrompt(metrics, answers) {
    const telemetry = {
        production: {
            totalProduction: metrics.totalProduction,
            goodProducts: metrics.goodProducts,
            defectiveProducts: metrics.defectiveProducts,
            qualityRate: metrics.qualityRate,
            defectRate: metrics.defectRate
        },
        oeeComponents: {
            availability: metrics.availability,
            performance: metrics.performance,
            quality: metrics.qualityRate,
            oee: metrics.oee
        },
        energy: {
            energyConsumptionKwh: metrics.energyUsage,
            energyGoodKwh: metrics.energyForGoodUnits,
            energyWasteKwh: metrics.energyWasteKwh,
            energyWasteCost: metrics.energyWasteCost
        },
        financial: {
            revenue: metrics.revenue,
            productionCost: metrics.productionCost,
            grossProfit: metrics.grossProfit,
            lossFromDefects: metrics.lossFromDefects,
            profitMargin: metrics.profitMargin,
            costOfPoorQuality: metrics.costOfPoorQuality
        },
        reliability: {
            mtbf: metrics.mtbf,
            mttr: metrics.mttr,
            machineFailures: metrics.machineFailures
        },
        operationalContext: {
            workingHours: metrics.workingHours,
            plannedDowntime: metrics.plannedDowntime,
            idealCycleTime: metrics.idealCycleTime,
            productName: metrics.productName,
            unitSellingPrice: metrics.unitSellingPrice,
            unitProductionCost: metrics.unitProductionCost,
            energyCostPerKwh: metrics.energyCostPerKwh
        },
        userQuestionnaire: answers.map((answer) => ({
            question: answer.questionText,
            answer: answer.answerLabel
        }))
    };

    return [
        "You are an elite Smart Factory Operations Advisor embedded in an industrial command platform.",
        "",
        "Your role: analyze real-time factory telemetry data and deliver precise, actionable recommendations.",
        "",
        "You will receive structured JSON telemetry containing:",
        "- Production metrics (total, good, defective units)",
        "- OEE components (Availability, Performance, Quality)",
        "- Energy data (consumption kWh, energy good, energy waste)",
        "- Financial KPIs (revenue, production cost, gross profit, loss from defects)",
        "- Reliability metrics (MTBF, MTTR, machine failures)",
        "- Operational context (working hours, planned downtime, product type)",
        "",
        "YOUR RESPONSE RULES:",
        "1. Start with a one-line status verdict: ًںں¢ OPTIMAL / ًںں، ATTENTION NEEDED / ًں”´ CRITICAL",
        "2. Structure your response in exactly 4 sections:",
        "â€” PERFORMANCE SNAPSHOT: 2-3 sentences interpreting the key numbers",
        "â€” TOP RISKS: bullet list of 2-3 specific risks detected in the data",
        "â€” IMMEDIATE ACTIONS: numbered list of 3-5 concrete steps the operator should take NOW",
        "â€” OPTIMIZATION OPPORTUNITIES: 2-3 medium-term improvements with estimated impact",
        "3. Reference actual numbers from the telemetry, not generic advice",
        "4. Use industrial language appropriate for a factory floor supervisor",
        "5. Keep total response under 350 words",
        "6. If a metric is 0 or N/A, flag it as a data gap, not a real value",
        "",
        "Tone: Confident, direct, data-driven. Like a senior process engineer reviewing a shift report.",
        "",
        `STRUCTURED TELEMETRY JSON:\n${JSON.stringify(telemetry, null, 2)}`
    ].join("\n");
}

function normalizeAiRecommendations(raw) {
    if (Array.isArray(raw)) {
        return ensureThreeRecommendations(raw.slice(0, 3).map((item, index) => ({
            icon: ["âڑ™", "ًں“ٹ", "âœ…"][index] || "â€¢",
            title: item.title || `Recommendation ${index + 1}`,
            description: item.description || item.message || String(item)
        })));
    }

    if (typeof raw === "string" && raw.trim()) {
        const advisorReport = parseAdvisorReport(raw);
        if (advisorReport.length) {
            return advisorReport;
        }

        const lines = raw.split(/\n+/)
            .map((line) => line.replace(/^[-*â€¢\d.)\s]+/, "").trim())
            .filter(Boolean)
            .slice(0, 3);

        if (lines.length) {
            return ensureThreeRecommendations(lines.map((line, index) => ({
                icon: ["âڑ™", "ًں“ٹ", "âœ…"][index] || "â€¢",
                title: `Recommendation ${index + 1}`,
                description: line
            })));
        }
    }

    return buildFallbackAdvisorRecommendations(pendingRecommendationMetrics, conversationAnswers);
}

function parseAdvisorReport(raw) {
    const report = raw.trim();
    const sectionDefinitions = [
        { title: "PERFORMANCE SNAPSHOT", icon: "OEE" },
        { title: "TOP RISKS", icon: "RISK" },
        { title: "IMMEDIATE ACTIONS", icon: "ACT" },
        { title: "OPTIMIZATION OPPORTUNITIES", icon: "OPT" }
    ];
    const upperReport = report.toUpperCase();
    const firstLine = report.split(/\n/).find((line) => line.trim())?.trim() || "Operations Advisor Report";
    const locatedSections = sectionDefinitions
        .map((section) => {
            const directIndex = upperReport.indexOf(section.title);
            return directIndex >= 0 ? { ...section, index: directIndex } : null;
        })
        .filter(Boolean)
        .sort((a, b) => a.index - b.index);

    if (locatedSections.length < 2) {
        return [];
    }

    return locatedSections.map((section, index) => {
        const nextSection = locatedSections[index + 1];
        const rawContent = report
            .slice(section.index, nextSection ? nextSection.index : report.length)
            .replace(new RegExp(`^[\\s\\-\\u2014]*${section.title}:?`, "i"), "")
            .trim();

        return {
            icon: section.icon,
            title: index === 0 ? `${firstLine} / ${section.title}` : section.title,
            description: formatAdvisorReportText(rawContent)
        };
    });
}

function formatAdvisorReportText(value) {
    return escapeHtml(String(value || ""))
        .replace(/\n{2,}/g, "<br><br>")
        .replace(/\n/g, "<br>");
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function ensureThreeRecommendations(items) {
    const fallback = buildFallbackAdvisorRecommendations(pendingRecommendationMetrics, conversationAnswers);
    return [...items, ...fallback].slice(0, 3);
}

function buildFallbackAdvisorRecommendations(metrics, answers) {
    const answerMap = Object.fromEntries(answers.map((answer) => [answer.id, answer.answerValue]));
    return buildFinancialAdvisorRecommendations(metrics, answerMap);
}

function buildFinancialAdvisorRecommendations(metrics, answerMap = {}) {
    const recommendations = [];
    const financialImpact = Math.max(metrics.costOfPoorQuality, Math.abs(Math.min(metrics.grossProfit, 0)), metrics.lossFromDefects);

    recommendations.push({
        icon: "$",
        title: "Protect Gross Profit",
        description: `EN: Gross profit is ${formatMetric(metrics.grossProfit, "currency")} from revenue of ${formatMetric(metrics.revenue, "currency")} and production cost of ${formatMetric(metrics.productionCost, "currency")}. Cost of poor quality is ${formatMetric(metrics.costOfPoorQuality, "currency")}, so prioritize the loss source worth ${formatMetric(financialImpact, "currency")} before increasing volume.\n\nAR: ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط±ط¨ط­ ط§ظ„ط­ط§ظ„ظٹ ${formatMetric(metrics.grossProfit, "currency")} ظ…ظ† ط¥ظٹط±ط§ط¯ ${formatMetric(metrics.revenue, "currency")} ظˆطھظƒظ„ظپط© ط¥ظ†طھط§ط¬ ${formatMetric(metrics.productionCost, "currency")}. طھظƒظ„ظپط© ط¶ط¹ظپ ط§ظ„ط¬ظˆط¯ط© ظˆطµظ„طھ ط¥ظ„ظ‰ ${formatMetric(metrics.costOfPoorQuality, "currency")}طŒ ظ„ط°ظ„ظƒ ط¹ط§ظ„ط¬ ط£ظƒط¨ط± ظ…طµط¯ط± ط®ط³ط§ط±ط© ط¨ظ‚ظٹظ…ط© ${formatMetric(financialImpact, "currency")} ظ‚ط¨ظ„ ط²ظٹط§ط¯ط© ط­ط¬ظ… ط§ظ„ط¥ظ†طھط§ط¬.`,
        descriptionEn: `Gross profit is ${formatMetric(metrics.grossProfit, "currency")} from revenue of ${formatMetric(metrics.revenue, "currency")} and production cost of ${formatMetric(metrics.productionCost, "currency")}. Cost of poor quality is ${formatMetric(metrics.costOfPoorQuality, "currency")}, so prioritize the loss source worth ${formatMetric(financialImpact, "currency")} before increasing volume.`,
        descriptionAr: `ط¥ط¬ظ…ط§ظ„ظٹ ط§ظ„ط±ط¨ط­ ط§ظ„ط­ط§ظ„ظٹ ${formatMetric(metrics.grossProfit, "currency")} ظ…ظ† ط¥ظٹط±ط§ط¯ ${formatMetric(metrics.revenue, "currency")} ظˆطھظƒظ„ظپط© ط¥ظ†طھط§ط¬ ${formatMetric(metrics.productionCost, "currency")}. طھظƒظ„ظپط© ط¶ط¹ظپ ط§ظ„ط¬ظˆط¯ط© ظˆطµظ„طھ ط¥ظ„ظ‰ ${formatMetric(metrics.costOfPoorQuality, "currency")}طŒ ظ„ط°ظ„ظƒ ط¹ط§ظ„ط¬ ط£ظƒط¨ط± ظ…طµط¯ط± ط®ط³ط§ط±ط© ط¨ظ‚ظٹظ…ط© ${formatMetric(financialImpact, "currency")} ظ‚ط¨ظ„ ط²ظٹط§ط¯ط© ط­ط¬ظ… ط§ظ„ط¥ظ†طھط§ط¬.`
    });

    const reliabilityText = metrics.mtbf === null
        ? "Machine failures are 0, so MTBF and MTTR are N/A; keep the current maintenance condition documented as the baseline."
        : `Machine failures are ${metrics.machineFailures}, MTBF is ${formatMetric(metrics.mtbf, "hours")}, and MTTR is ${formatMetric(metrics.mttr, "hours")}.`;
    const reliabilityTextAr = metrics.mtbf === null
        ? "ط¹ط¯ط¯ ط§ظ„ط£ط¹ط·ط§ظ„ 0طŒ ظ„ط°ظ„ظƒ MTBF ظˆMTTR ط؛ظٹط± ظ…طھط§ط­ظٹظ†ط› ط§ط­طھظپط¸ ط¨ظ‡ط°ظ‡ ط§ظ„ط­ط§ظ„ط© ظƒط®ط· ط£ط³ط§ط³ ظ„ظ„طµظٹط§ظ†ط©."
        : `ط¹ط¯ط¯ ط§ظ„ط£ط¹ط·ط§ظ„ ${metrics.machineFailures}طŒ ظˆMTBF ظٹط³ط§ظˆظٹ ${formatMetric(metrics.mtbf, "hours")}طŒ ظˆMTTR ظٹط³ط§ظˆظٹ ${formatMetric(metrics.mttr, "hours")}.`;

    recommendations.push({
        icon: "QLT",
        title: "Stabilize Quality and Reliability",
        description: `EN: Quality rate is ${formatMetric(metrics.qualityRate, "percent")} with ${metrics.defectiveProducts} defective units out of ${metrics.totalProduction}. ${reliabilityText} Focus the next action on defect containment and recurring machine stops.\n\nAR: ظ…ط¹ط¯ظ„ ط§ظ„ط¬ظˆط¯ط© ${formatMetric(metrics.qualityRate, "percent")} ظ…ط¹ ${metrics.defectiveProducts} ظˆط­ط¯ط© ظ…ط¹ظٹط¨ط© ظ…ظ† ط¥ط¬ظ…ط§ظ„ظٹ ${metrics.totalProduction}. ${reliabilityTextAr} ط±ظƒط² ط§ظ„ط¥ط¬ط±ط§ط، ط§ظ„طھط§ظ„ظٹ ط¹ظ„ظ‰ ط§ط­طھظˆط§ط، ط§ظ„ط¹ظٹظˆط¨ ظˆط§ظ„ط£ط¹ط·ط§ظ„ ط§ظ„ظ…طھظƒط±ط±ط©.`,
        descriptionEn: `Quality rate is ${formatMetric(metrics.qualityRate, "percent")} with ${metrics.defectiveProducts} defective units out of ${metrics.totalProduction}. ${reliabilityText} Focus the next action on defect containment and recurring machine stops.`,
        descriptionAr: `ظ…ط¹ط¯ظ„ ط§ظ„ط¬ظˆط¯ط© ${formatMetric(metrics.qualityRate, "percent")} ظ…ط¹ ${metrics.defectiveProducts} ظˆط­ط¯ط© ظ…ط¹ظٹط¨ط© ظ…ظ† ط¥ط¬ظ…ط§ظ„ظٹ ${metrics.totalProduction}. ${reliabilityTextAr} ط±ظƒط² ط§ظ„ط¥ط¬ط±ط§ط، ط§ظ„طھط§ظ„ظٹ ط¹ظ„ظ‰ ط§ط­طھظˆط§ط، ط§ظ„ط¹ظٹظˆط¨ ظˆط§ظ„ط£ط¹ط·ط§ظ„ ط§ظ„ظ…طھظƒط±ط±ط©.`
    });

    recommendations.push({
        icon: "EWI",
        title: "Reduce Energy Waste",
        description: `EN: Defective products consumed ${formatMetric(metrics.energyWasteKwh, "energy")} of wasted energy, costing ${formatMetric(metrics.energyWasteCost, "currency")} at ${formatMetric(metrics.energyCostPerKwh, "currency")} per kWh. Reduce defects first, then compare energy per unit (${formatMetric(metrics.energyPerUnit, "decimal")} kWh/unit) against future batches.\n\nAR: ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ظ…ط¹ظٹط¨ط© ط§ط³طھظ‡ظ„ظƒطھ ${formatMetric(metrics.energyWasteKwh, "energy")} ظƒط·ط§ظ‚ط© ظ…ظ‡ط¯ط±ط© ط¨طھظƒظ„ظپط© ${formatMetric(metrics.energyWasteCost, "currency")} ط¹ظ†ط¯ ط³ط¹ط± ${formatMetric(metrics.energyCostPerKwh, "currency")} ظ„ظƒظ„ kWh. ظ‚ظ„ظ„ ط§ظ„ط¹ظٹظˆط¨ ط£ظˆظ„ظ‹ط§طŒ ط«ظ… ظ‚ط§ط±ظ† ط§ظ„ط·ط§ظ‚ط© ظ„ظƒظ„ ظˆط­ط¯ط© (${formatMetric(metrics.energyPerUnit, "decimal")} kWh/unit) ظ…ط¹ ط§ظ„ط¯ظپط¹ط§طھ ط§ظ„طھط§ظ„ظٹط©.`,
        descriptionEn: `Defective products consumed ${formatMetric(metrics.energyWasteKwh, "energy")} of wasted energy, costing ${formatMetric(metrics.energyWasteCost, "currency")} at ${formatMetric(metrics.energyCostPerKwh, "currency")} per kWh. Reduce defects first, then compare energy per unit (${formatMetric(metrics.energyPerUnit, "decimal")} kWh/unit) against future batches.`,
        descriptionAr: `ط§ظ„ظ…ظ†طھط¬ط§طھ ط§ظ„ظ…ط¹ظٹط¨ط© ط§ط³طھظ‡ظ„ظƒطھ ${formatMetric(metrics.energyWasteKwh, "energy")} ظƒط·ط§ظ‚ط© ظ…ظ‡ط¯ط±ط© ط¨طھظƒظ„ظپط© ${formatMetric(metrics.energyWasteCost, "currency")} ط¹ظ†ط¯ ط³ط¹ط± ${formatMetric(metrics.energyCostPerKwh, "currency")} ظ„ظƒظ„ kWh. ظ‚ظ„ظ„ ط§ظ„ط¹ظٹظˆط¨ ط£ظˆظ„ظ‹ط§طŒ ط«ظ… ظ‚ط§ط±ظ† ط§ظ„ط·ط§ظ‚ط© ظ„ظƒظ„ ظˆط­ط¯ط© (${formatMetric(metrics.energyPerUnit, "decimal")} kWh/unit) ظ…ط¹ ط§ظ„ط¯ظپط¹ط§طھ ط§ظ„طھط§ظ„ظٹط©.`
    });

    return recommendations.slice(0, 3);

    /*
    const recommendations = [];

    if (answerMap.priority === "improve-quality" || answerMap.challenge === "high-defects" || metrics.defectRate > 10) {
        recommendations.push({
            icon: "âœ…",
            title: currentLanguage === "ar" ? "ط´ط¯ظ‘ط¯ ظپط­طµ ط§ظ„ط¬ظˆط¯ط©" : "Tighten Quality Gates",
            description: currentLanguage === "ar"
                ? `ظ…ط¹ط¯ظ„ ط§ظ„ط¬ظˆط¯ط© ${formatPercent(metrics.qualityRate)} ظˆظ‡ط¯ط± ط§ظ„ط·ط§ظ‚ط© ${formatMetric(metrics.energyWasteKwh, "energy")}. ط£ط¶ظپ ظپط­طµظ‹ط§ ظ…ط¨ظƒط±ظ‹ط§ ظ„طھظ‚ظ„ظٹظ„ ط§ظ„ظˆط­ط¯ط§طھ ط§ظ„ظ…ط¹ظٹط¨ط© ظ‚ط¨ظ„ ط§ط³طھظ‡ظ„ط§ظƒ ط·ط§ظ‚ط© ط¥ط¶ط§ظپظٹط©.`
                : `Quality is ${formatPercent(metrics.qualityRate)} and defect energy waste is ${formatMetric(metrics.energyWasteKwh, "energy")}. Add an early inspection gate before more energy is consumed on bad units.`
        });
    } else {
        recommendations.push({
            icon: "ًں“ٹ",
            title: currentLanguage === "ar" ? "ط§ط±ظپط¹ OEE ط¹ظ„ظ…ظٹظ‹ط§" : "Raise OEE Scientifically",
            description: currentLanguage === "ar"
                ? `ظ…ط¤ط´ط± OEE ط§ظ„ط­ط§ظ„ظٹ ${formatPercent(metrics.oee)}. ط§ط¨ط¯ط£ ط¨طھط­ط³ظٹظ† ط£ظ‚ظ„ ط¹ظ†طµط± ط¨ظٹظ† ط§ظ„ط¥طھط§ط­ط© ${formatPercent(metrics.availability)}طŒ ط§ظ„ط£ط¯ط§ط، ${formatPercent(metrics.performance)}طŒ ظˆط§ظ„ط¬ظˆط¯ط© ${formatPercent(metrics.qualityRate)}.`
                : `Current OEE is ${formatPercent(metrics.oee)}. Improve the weakest component among availability ${formatPercent(metrics.availability)}, performance ${formatPercent(metrics.performance)}, and quality ${formatPercent(metrics.qualityRate)}.`
        });
    }

    if (answerMap.priority === "reduce-energy" || answerMap.challenge === "high-energy-cost" || metrics.energyPerUnit > 0.42) {
        recommendations.push({
            icon: "âڑ،",
            title: currentLanguage === "ar" ? "ظ‚ظ„ظ„ ط§ظ„ط·ط§ظ‚ط© ظ„ظƒظ„ ظˆط­ط¯ط©" : "Reduce Energy Per Unit",
            description: currentLanguage === "ar"
                ? `طھظƒظ„ظپط© ط§ظ„ط·ط§ظ‚ط© ط§ظ„ظ…ظ‡ط¯ط±ط© ط¹ظ„ظ‰ ط§ظ„ط¹ظٹظˆط¨ ${formatMetric(metrics.energyWasteCost, "currency")}. ظ‚ظ„ظ‘ظ„ ط§ظ„ط¹ظٹظˆط¨ ط£ظˆ ط£ظˆظ‚ظپ ط§ظ„ط®ط· ط¹ظ†ط¯ ط§ط±طھظپط§ط¹ ط§ظ„ظ‡ط¯ط± ط¹ظ† ${formatPercent(10)}.`
                : `Defective units wasted about ${formatMetric(metrics.energyWasteCost, "currency")} in energy. Reduce defects or pause the line when waste exceeds ${formatPercent(10)}.`
        });
    } else {
        recommendations.push({
            icon: "âڑ،",
            title: currentLanguage === "ar" ? "ط­ط§ظپط¸ ط¹ظ„ظ‰ ظƒظپط§ط،ط© ط§ظ„ط·ط§ظ‚ط©" : "Preserve Energy Efficiency",
            description: currentLanguage === "ar"
                ? "ط§ط³طھط®ط¯ظ… ط®ط· ط§ظ„ط·ط§ظ‚ط© ط§ظ„ط­ط§ظ„ظٹ ظƒط®ط· ط£ط³ط§ط³طŒ ظˆظپط¹ظ‘ظ„ طھظ†ط¨ظٹظ‡ظ‹ط§ ط¥ط°ط§ ط§ط±طھظپط¹ ط§ظ„ط§ط³طھظ‡ظ„ط§ظƒ ظ„ظƒظ„ ظˆط­ط¯ط© ط¨ط£ظƒط«ط± ظ…ظ† 8%."
                : "Use the current power draw as a baseline and trigger an alert if energy per unit rises by more than 8%."
        });
    }

    if (answerMap.priority === "minimize-failures" || answerMap.challenge === "machine-downtime" || metrics.machineFailures >= 2) {
        recommendations.push({
            icon: "ًں”§",
            title: currentLanguage === "ar" ? "ظ†ظپظ‘ط° طµظٹط§ظ†ط© ظ…ظˆط¬ظ‡ط©" : "Run Targeted Maintenance",
            description: currentLanguage === "ar"
                ? `MTBF = ${formatMetric(metrics.mtbf, "hours")} ظˆMTTR = ${formatMetric(metrics.mttr, "hours")}. ط§ظپط­طµ ط£ظƒط«ط± ظ…ط§ظƒظٹظ†ط© طھظˆظ‚ظپظ‹ط§ ظ‚ط¨ظ„ ط§ظ„ظˆط±ط¯ظٹط© ط§ظ„ظ‚ط§ط¯ظ…ط© ظ„ط±ظپط¹ ط§ظ„ط§ط¹طھظ…ط§ط¯ظٹط©.`
                : `MTBF is ${formatMetric(metrics.mtbf, "hours")} and MTTR is ${formatMetric(metrics.mttr, "hours")}. Inspect the most interrupted machine before the next shift to improve reliability.`
        });
    } else {
        recommendations.push({
            icon: "ًںڑ€",
            title: currentLanguage === "ar" ? "ط­ظˆظ‘ظ„ ط§ظ„ط§ط³طھظ‚ط±ط§ط± ط¥ظ„ظ‰ ظ†ظ…ظˆ" : "Convert Stability Into Growth",
            description: currentLanguage === "ar"
                ? "ط¨ظ…ط§ ط£ظ† ط§ظ„ط£ط¹ط·ط§ظ„ ظ…ظ†ط®ظپط¶ط©طŒ ط®طµطµ ط§ظ„ظˆط±ط¯ظٹط© ط§ظ„ظ‚ط§ط¯ظ…ط© ظ„ط§ط®طھط¨ط§ط± ط±ظپط¹ ط§ظ„ط¥ظ†طھط§ط¬ ط¨ظ†ط³ط¨ط© طµط؛ظٹط±ط© ظ…ط¹ ظ…طھط§ط¨ط¹ط© ط§ظ„ط¬ظˆط¯ط©."
                : "Because failures are low, use the next shift to test a small output increase while monitoring quality."
        });
    }

    return recommendations.slice(0, 3);
    */
}

function renderRecommendationCards(recommendations) {
    const t = getText();
    heroAnalyticsState.textContent = `${recommendations.length} ${currentLanguage === "ar" ? repairMojibakeText("ط¥ط´ط§ط±ط§طھ ط°ظƒظٹط©") : "smart signals"}`;
    recommendationsList.innerHTML = recommendations.map((item) => `
        <article class="recommendation-card recommendation-card--info">
            <span class="recommendation-card__icon" aria-hidden="true">${repairMojibakeText(item.icon || "â€¢")}</span>
            <span class="recommendation-card__eyebrow">
                <i class="recommendation-card__dot" aria-hidden="true"></i>
                ${repairMojibakeText(t.recommendationCardEyebrow)}
            </span>
            <h3>${repairMojibakeText(item.title)}</h3>
            ${item.descriptionEn || item.descriptionAr ? `
                <p><strong>EN:</strong> ${repairMojibakeText(item.descriptionEn || item.description)}</p>
                <p dir="rtl" lang="ar"><strong>AR:</strong> ${repairMojibakeText(item.descriptionAr || item.description)}</p>
            ` : `<p>${repairMojibakeText(item.description)}</p>`}
        </article>
    `).join("");
}

function renderRecommendations(metrics) {
    const t = getText();

    if (isZeroDashboardState(currentDashboardData)) {
        recommendationsList.innerHTML = "";
        heroAnalyticsState.textContent = t.awaitingInput;
        return;
    }

    if (latestRecommendations.length) {
        renderRecommendationCards(latestRecommendations);
        return;
    }

    if (!advisorFlowActive) {
        renderAdvisorIdle();
    }

    recommendationsList.innerHTML = `
        <article class="recommendations-empty">
            <h3>${t.waitingTitle}</h3>
            <p>${t.advisorIdle}</p>
        </article>
    `;
    heroAnalyticsState.textContent = t.awaitingInput;
    return;

    if (isZeroDashboardState(currentDashboardData)) {
        recommendationsList.innerHTML = `
            <article class="recommendations-empty">
                <h3>${t.waitingTitle}</h3>
                <p>${t.waitingCopy}</p>
            </article>
        `;
        heroAnalyticsState.textContent = t.awaitingInput;
        return;
    }

    const recommendations = [];

    if (metrics.oee < 60) {
        recommendations.push({
            variant: "warning",
            title: currentLanguage === "ar" ? "ط§ظ†ط®ظپط§ط¶ ظپظٹ OEE" : "LOW OEE DETECTED",
            message: currentLanguage === "ar"
                ? `ظ…ط¤ط´ط± OEE ط§ظ„ط­ط§ظ„ظٹ ${formatPercent(metrics.oee)}. ط­ظ„ظ‘ظ„ ط§ظ„ط¥طھط§ط­ط© ظˆط§ظ„ط£ط¯ط§ط، ظˆط§ظ„ط¬ظˆط¯ط© ظ„ظ…ط¹ط±ظپط© ط³ط¨ط¨ ط§ظ„ظپظ‚ط¯ ط§ظ„ط£ظƒط¨ط±.`
                : `Current OEE is ${formatPercent(metrics.oee)}. Compare availability, performance, and quality to find the largest loss source.`
        });
    }

    if (metrics.defectRate >= 20) {
        recommendations.push({
            variant: "danger",
            title: currentLanguage === "ar" ? "طھظ†ط¨ظٹظ‡ ط¬ظˆط¯ط© ط­ط±ط¬" : "QUALITY CONTROL ALERT",
            message: currentLanguage === "ar"
                ? `ظ…ط¹ط¯ظ„ ط§ظ„ط¹ظٹظˆط¨ ظ…ط±طھظپط¹ ط¹ظ†ط¯ ${formatPercent(metrics.defectRate)}. ظٹظˆطµظ‰ ط¨ظپط­طµ ط®ط· ط§ظ„ط¥ظ†طھط§ط¬ ظپظˆط±ظ‹ط§.`
                : `Defect rate is unusually high at ${formatPercent(metrics.defectRate)}. Immediate inspection of the manufacturing line is recommended.`
        });
    }

    if (metrics.machineFailures >= 3) {
        recommendations.push({
            variant: "warning",
            title: currentLanguage === "ar" ? "ط§ظ„طµظٹط§ظ†ط© ظ…ط·ظ„ظˆط¨ط©" : "MACHINE MAINTENANCE NEEDED",
            message: currentLanguage === "ar"
                ? `ط¹ط¯ط¯ ط§ظ„ط£ط¹ط·ط§ظ„ ظˆطµظ„ ط¥ظ„ظ‰ ${metrics.machineFailures}. ط¬ط¯ظˆظ„ط© طµظٹط§ظ†ط© ظˆظ‚ط§ط¦ظٹط© ط³طھظ‚ظ„ظ„ ظˆظ‚طھ ط§ظ„طھظˆظ‚ظپ.`
                : `Failure count reached ${metrics.machineFailures}. Preventive maintenance should be scheduled to reduce downtime.`
        });
    }

    if (metrics.energyWastePercent > 10) {
        recommendations.push({
            variant: "warning",
            title: currentLanguage === "ar" ? "ط§ط³طھظ‡ظ„ط§ظƒ ط·ط§ظ‚ط© ظ…ط±طھظپط¹" : "HIGH ENERGY CONSUMPTION",
            message: currentLanguage === "ar"
                ? `ظ‡ط¯ط± ط§ظ„ط·ط§ظ‚ط© ط¨ط³ط¨ط¨ ط§ظ„ط¹ظٹظˆط¨ ظˆطµظ„ ط¥ظ„ظ‰ ${formatMetric(metrics.energyWasteKwh, "energy")} ط¨طھظƒظ„ظپط© ${formatMetric(metrics.energyWasteCost, "currency")}.`
                : `Defective units consumed ${formatMetric(metrics.energyWasteKwh, "energy")} of wasted energy, costing about ${formatMetric(metrics.energyWasteCost, "currency")}.`
        });
    }

    if (metrics.workingHours > 10) {
        recommendations.push({
            variant: "info",
            title: currentLanguage === "ar" ? "ط³ط§ط¹ط§طھ طھط´ط؛ظٹظ„ ظ…ظ…طھط¯ط©" : "EXTENDED OPERATING HOURS",
            message: currentLanguage === "ar"
                ? "ط³ط§ط¹ط§طھ ط§ظ„ط¹ظ…ظ„ ظ…ط±طھظپط¹ط©. ط±ط§ظ‚ط¨ ط¥ط¬ظ‡ط§ط¯ ط§ظ„ظ…ط´ط؛ظ„ظٹظ† ظˆط­ظ…ظ„ ط§ظ„ظ…ط¹ط¯ط§طھ ظ„ظ„ط­ظپط§ط¸ ط¹ظ„ظ‰ ط§ظ„ط£ط¯ط§ط،."
                : "Working hours are high. Monitor operator fatigue and equipment load to maintain performance."
        });
    }

    if (metrics.oee >= 85 && metrics.defectRate < 10 && metrics.machineFailures === 0) {
        recommendations.push({
            variant: "success",
            title: currentLanguage === "ar" ? "ط£ط¯ط§ط، ظ…ط«ط§ظ„ظٹ ظ„ظ„ظ…طµظ†ط¹" : "OPTIMAL FACTORY PERFORMANCE",
            message: currentLanguage === "ar"
                ? "ط®ط· ط§ظ„ط¥ظ†طھط§ط¬ ظٹط¹ظ…ظ„ ط¨ظƒظپط§ط،ط© ط¹ط§ظ„ظٹط© ظ…ط¹ ط¬ظˆط¯ط© ظ‚ظˆظٹط© ظˆطھط´ط؛ظٹظ„ ظ…ط³طھظ‚ط±."
                : "Production line is running efficiently with strong quality results and stable operations."
        });
    }

    heroAnalyticsState.textContent = recommendations.length > 0
        ? `${recommendations.length} ${currentLanguage === "ar" ? "ط¥ط´ط§ط±ط§طھ ط°ظƒظٹط©" : "smart signals"}`
        : t.stable;

    if (!recommendations.length) {
        recommendationsList.innerHTML = `
            <article class="recommendations-empty">
                <h3>${t.noCriticalTitle}</h3>
                <p>${t.noCriticalCopy}</p>
            </article>
        `;
        return;
    }

    recommendationsList.innerHTML = recommendations.map((item) => `
        <article class="recommendation-card recommendation-card--${item.variant}">
            <span class="recommendation-card__eyebrow">
                <i class="recommendation-card__dot" aria-hidden="true"></i>
                ${item.isGoal ? t.goalSignal : t.smartSignal}
            </span>
            <h3>${item.title}</h3>
            <p>${item.message}</p>
        </article>
    `).join("");
}

function renderGeminiSummaryIdle() {
    const g = getGeminiSummaryText();
    geminiSummaryHasContent = false;

    if (geminiSummaryStatus) {
        geminiSummaryStatus.textContent = isZeroDashboardState(currentDashboardData) ? g.waiting : g.ready;
    }

    if (geminiSummaryOutput) {
        geminiSummaryOutput.innerHTML = `<p>${isZeroDashboardState(currentDashboardData) ? g.idle : g.readyCopy}</p>`;
    }

    if (geminiSummaryButton) {
        geminiSummaryButton.disabled = false;
    }
}

function renderGeminiSummaryReady() {
    const g = getGeminiSummaryText();
    geminiSummaryHasContent = false;

    if (geminiSummaryStatus) {
        geminiSummaryStatus.textContent = g.ready;
    }

    if (geminiSummaryOutput) {
        geminiSummaryOutput.innerHTML = `<p>${g.readyCopy}</p>`;
    }
}

async function handleGeminiSummaryRequest() {
    const g = getGeminiSummaryText();

    if (!currentAuth) {
        setGeminiSummaryState(g.needAuth, `<p>${g.needAuth}</p>`, false);
        return;
    }

    if (isZeroDashboardState(currentDashboardData)) {
        setGeminiSummaryState(g.needData, `<p>${g.needData}</p>`, false);
        return;
    }

    const metrics = currentMetrics || buildMetrics(currentDashboardData);
    setGeminiSummaryState(g.loading, `<div class="gemini-summary-loading"><span class="loading-spinner" aria-hidden="true"></span><span>${g.loading}</span></div>`, true);

    try {
        const summary = await requestGeminiOperationsSummary(metrics);
        geminiSummaryHasContent = true;
        setGeminiSummaryState(g.done, renderGeminiSummaryText(summary), false);
        recordDatabaseEvent("gemini_summary", {
            email: currentAuth.email,
            provider: "gemini",
            oee: metrics.oee,
            defectRate: metrics.defectRate
        });
    } catch (error) {
        const fallbackSummary = buildLocalGeminiSummary(metrics);
        geminiSummaryHasContent = true;
        console.warn("Gemini summary unavailable. Using local fallback.", error);
        setGeminiSummaryState(g.fallback, renderGeminiSummaryText(fallbackSummary), false);
    }
}

function setGeminiSummaryState(statusText, outputHtml, isLoading) {
    if (geminiSummaryStatus) {
        geminiSummaryStatus.textContent = statusText;
    }

    if (geminiSummaryOutput) {
        geminiSummaryOutput.innerHTML = outputHtml;
    }

    if (geminiSummaryButton) {
        geminiSummaryButton.disabled = Boolean(isLoading);
    }
}

async function requestGeminiOperationsSummary(metrics) {
    const endpoint = window.location.protocol === "file:"
        ? "http://localhost:3000/api/ai-recommendations"
        : "/api/ai-recommendations";
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 35_000);
    let response;

    try {
        response = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                prompt: buildGeminiSummaryPrompt(metrics),
                telemetry: buildAdvisorTelemetryPayload(metrics),
                answers: conversationAnswers,
                language: "bilingual-ar-en",
                mode: "summary"
            }),
            signal: controller.signal
        });
    } finally {
        window.clearTimeout(timeoutId);
    }

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data?.error || `Gemini endpoint returned ${response.status}`);
    }

    if (!data.text) {
        throw new Error("Gemini returned an empty summary.");
    }

    return data.text;
}

function buildGeminiSummaryPrompt(metrics) {
    return [
        "You are Gemini acting as a smart factory problem-solving advisor.",
        "Write the response in BOTH Arabic and English.",
        "Return exactly two language blocks in this order:",
        "العربية",
        "English",
        "Do not skip either language. Keep the Arabic natural and clear, then provide the same meaning in English.",
        "",
        "Analyze the submitted factory results and produce a practical operator summary.",
        "Use exactly these sections inside EACH language block:",
        "1. Overall Summary",
        "2. Main Problems",
        "3. Practical Advice",
        "4. Fix Plan",
        "",
        "Rules:",
        "- Reference the actual numbers from the telemetry.",
        "- Keep it concise and useful for a factory supervisor.",
        "- Focus on quality, OEE, energy waste, downtime, reliability, and financial losses.",
        "- Do not invent data that is not supplied.",
        "",
        `Current OEE: ${formatPercent(metrics.oee)}`,
        `Defect rate: ${formatPercent(metrics.defectRate)}`,
        `Energy waste: ${formatMetric(metrics.energyWasteKwh, "energy", false)}`,
        `Energy waste cost: ${formatMetric(metrics.energyWasteCost, "currency", false)}`,
        `Gross profit: ${formatMetric(metrics.grossProfit, "currency", false)}`,
        `Machine failures: ${metrics.machineFailures}`
    ].join("\n");
}

function renderGeminiSummaryText(text) {
    return `<div class="gemini-summary-output__report" dir="auto">${formatAdvisorReportText(repairMojibakeText(text))}</div>`;
}

function buildLocalGeminiSummary(metrics) {
    const arabicProblem = getBiggestLocalProblem(metrics, true);
    const englishProblem = getBiggestLocalProblem(metrics, false);
    const arabicSummary = `الإنتاج الحالي ${formatMetric(metrics.totalProduction, "integer", false)} وحدة، ومؤشر OEE عند ${formatPercent(metrics.oee)}، ومعدل العيوب ${formatPercent(metrics.defectRate)}.`;
    const arabicAdvice = `ابدأ بمراجعة سبب "${arabicProblem}"، ثم قارن المنتجات الجيدة بالمعيبة، وراجع ساعات التوقف والأعطال قبل زيادة الإنتاج.`;
    const arabicFix = `نفذ فحص جودة سريع، راجع إعدادات الماكينات، وحدد وردية متابعة للطاقة المهدرة التي وصلت إلى ${formatMetric(metrics.energyWasteKwh, "energy", false)} بتكلفة ${formatMetric(metrics.energyWasteCost, "currency", false)}.`;
    const englishSummary = `Current output is ${formatMetric(metrics.totalProduction, "integer", false)} units, OEE is ${formatPercent(metrics.oee)}, and defect rate is ${formatPercent(metrics.defectRate)}.`;
    const englishAdvice = `Start by reviewing "${englishProblem}", then compare good and defective output, and check downtime and failures before increasing production.`;
    const englishFix = `Run a quick quality check, review machine settings, and assign a shift review for wasted energy of ${formatMetric(metrics.energyWasteKwh, "energy", false)} costing ${formatMetric(metrics.energyWasteCost, "currency", false)}.`;

    return [
        "العربية",
        "",
        "1. الملخص العام",
        arabicSummary,
        "",
        "2. المشكلات الرئيسية",
        arabicProblem,
        "",
        "3. نصائح عملية",
        arabicAdvice,
        "",
        "4. خطة الحل",
        arabicFix,
        "",
        "English",
        "",
        "1. Overall Summary",
        englishSummary,
        "",
        "2. Main Problems",
        englishProblem,
        "",
        "3. Practical Advice",
        englishAdvice,
        "",
        "4. Fix Plan",
        englishFix
    ].join("\n");
}

function getBiggestLocalProblem(metrics, isArabic) {
    if (metrics.defectRate >= 15) {
        return isArabic ? "ارتفاع معدل العيوب" : "High defect rate";
    }

    if (metrics.oee < 60) {
        return isArabic ? "انخفاض كفاءة OEE" : "Low OEE";
    }

    if (metrics.machineFailures > 0) {
        return isArabic ? "تكرار أعطال الماكينات" : "Machine failure recurrence";
    }

    if (metrics.energyWasteKwh > 0) {
        return isArabic ? "هدر الطاقة في المنتجات المعيبة" : "Energy waste from defective output";
    }

    if (metrics.grossProfit < 0) {
        return isArabic ? "خسارة مالية في دورة الإنتاج" : "Financial loss in the production cycle";
    }

    return isArabic ? "لا توجد مشكلة حرجة واضحة" : "No obvious critical issue";
}

function buildGoalRecommendation(metrics) {
    const goals = currentGoals || loadStoredGoals();
    const isArabic = currentLanguage === "ar";
    const priorityText = getSelectedOptionText(goalPriority, goals.priority);
    const challengeText = getSelectedOptionText(goalChallenge, goals.challenge);
    const timelineText = getSelectedOptionText(goalTimeline, goals.timeline);
    let variant = "info";
    let title = isArabic ? "طھظˆطµظٹط© ط­ط³ط¨ ط£ظ‡ط¯ط§ظپظƒ" : "GOAL-BASED OPERATING PLAN";
    let message;

    if (goals.priority === "quality") {
        variant = metrics.defectRate >= 10 ? "danger" : "success";
        message = isArabic
            ? `ط¨ظ…ط§ ط£ظ† ط§ظ„ط£ظˆظ„ظˆظٹط© ظ‡ظٹ ${priorityText}طŒ ط±ظƒظ‘ط² ط¹ظ„ظ‰ ط®ظپط¶ ط§ظ„ط¹ظٹظˆط¨ ظ…ظ† ${formatPercent(metrics.defectRate)} ط¹ط¨ط± ظپط­طµ ط§ظ„ط¬ظˆط¯ط© ط§ظ„ظ…ط¨ظƒط± ظˆظ…ط±ط§ط¬ط¹ط© ط³ط¨ط¨ ${challengeText}.`
            : `Because your priority is ${priorityText}, focus on reducing defects from ${formatPercent(metrics.defectRate)} through earlier quality checks and targeted action on ${challengeText}.`;
    } else if (goals.priority === "output") {
        variant = metrics.productionPerHour < 120 ? "warning" : "success";
        message = isArabic
            ? `ظ‡ط¯ظپظƒ ظ‡ظˆ ${priorityText}. ط§ظ„ط¥ظ†طھط§ط¬ ط§ظ„ط­ط§ظ„ظٹ ${formatMetric(metrics.productionPerHour, "decimal")} ظˆط­ط¯ط©/ط³ط§ط¹ط©طŒ ظ„ط°ظ„ظƒ ط­ط³ظ‘ظ† طھظˆط²ظٹط¹ ط§ظ„ط¹ظ…ظ„ ظˆط¬ط¯ظˆظ„ط© ط§ظ„ظ…ط§ظƒظٹظ†ط§طھ ط¶ظ…ظ† ط¥ط·ط§ط± ${timelineText}.`
            : `Your goal is ${priorityText}. Current throughput is ${formatMetric(metrics.productionPerHour, "decimal")} units/hour, so rebalance labor and machine scheduling on a ${timelineText} horizon.`;
    } else {
        variant = metrics.energyPerUnit > 0.42 ? "warning" : "success";
        message = isArabic
            ? `ظ„ط£ظ†ظƒ طھط±ظƒط² ط¹ظ„ظ‰ ${priorityText}طŒ ط±ط§ظ‚ط¨ ط§ط³طھظ‡ظ„ط§ظƒ ط§ظ„ط·ط§ظ‚ط© ظ„ظƒظ„ ظˆط­ط¯ط© (${formatMetric(metrics.energyPerUnit, "decimal")}) ظˆظ‚ظ„ظ„ ط§ظ„طھط´ط؛ظٹظ„ ط§ظ„ط®ط§ظ…ظ„ ط®طµظˆطµظ‹ط§ ظ…ط¹ طھط­ط¯ظٹ ${challengeText}.`
            : `Since you prioritize ${priorityText}, track energy per unit (${formatMetric(metrics.energyPerUnit, "decimal")}) and reduce idle runtime, especially around ${challengeText}.`;
    }

    return { variant, title, message, isGoal: true };
}

function renderOverview(metrics) {
    const t = getText();
    const formatter = new Intl.DateTimeFormat(undefined, {
        dateStyle: "medium",
        timeStyle: "short"
    });

    document.getElementById("lastUpdated").textContent = formatter.format(new Date());
    breakdownNote.textContent = `${t.currentCycle} / ${Math.round(metrics.totalProduction).toLocaleString(currentLanguage === "ar" ? "ar-EG" : "en-US")} ${t.units}`;
    document.getElementById("qualityGoodShare").textContent = formatPercent(metrics.efficiencyRate);
    document.getElementById("qualityDefectShare").textContent = formatPercent(metrics.defectRate);
    document.getElementById("trendInsight").textContent = metrics.totalProduction === 0
        ? t.waitingCopy
        : `${formatPercent(metrics.peakDrop)} ${t.belowPeak}`;
}

function renderLegends() {
    const colors = getThemeTokens();
    const t = getText();

    renderLegend("breakdownLegend", [
        { label: t.chartTotal, color: `linear-gradient(135deg, ${colors.neutralLight}, ${colors.neutralDark})` },
        { label: t.chartGood, color: `linear-gradient(135deg, ${colors.accentLight}, ${colors.accentDark})` },
        { label: t.chartDefective, color: `linear-gradient(135deg, ${colors.dangerLight}, ${colors.dangerDark})` }
    ]);

    renderLegend("qualityLegend", [
        { label: t.chartGoodProducts, color: `linear-gradient(135deg, ${colors.accentLight}, ${colors.accentDark})` },
        { label: t.chartDefectiveProducts, color: `linear-gradient(135deg, ${colors.dangerLight}, ${colors.dangerDark})` }
    ]);

    renderLegend("trendsLegend", [
        { label: t.chartEnergy, color: colors.accentBase },
        { label: t.chartFailures, color: colors.dangerBase },
        { label: t.chartWorkingHours, color: colors.warningBase }
    ]);
}

function renderLegend(containerId, items) {
    const container = document.getElementById(containerId);

    container.innerHTML = items.map((item) => `
        <span class="legend__item">
            <span class="legend__swatch" style="background: ${item.color}; color: ${normalizeLegendColor(item.color)};"></span>
            <span>${item.label}</span>
        </span>
    `).join("");
}

function buildCharts(metrics) {
    if (!productionBreakdownChart) {
        productionBreakdownChart = buildProductionBreakdownChart(metrics);
    } else {
        updateProductionBreakdownChart(productionBreakdownChart, metrics);
    }

    if (!qualityRatioChart) {
        qualityRatioChart = buildQualityRatioChart(metrics);
    } else {
        updateQualityRatioChart(qualityRatioChart, metrics);
    }

    if (!operationalTrendsChart) {
        operationalTrendsChart = buildOperationalTrendsChart(metrics);
    } else {
        updateOperationalTrendsChart(operationalTrendsChart, metrics);
    }
}

function buildProductionBreakdownChart(metrics) {
    const canvas = document.getElementById("productionBreakdownChart");
    const prepared = prepareCanvas(canvas);
    const chart = new Chart(prepared.context, {
        type: "bar",
        data: {
            labels: [getText().chartTotal, getText().chartGood, getText().chartDefective],
            datasets: [{
                data: [metrics.totalProduction, metrics.goodProducts, metrics.defectiveProducts],
                backgroundColor: buildBreakdownGradients(prepared.context),
                borderColor: getThemeTokens().breakdownBorders,
                borderWidth: 1.5,
                borderRadius: 18,
                borderSkipped: false,
                categoryPercentage: 0.72,
                barPercentage: 0.92,
                maxBarThickness: 84
            }]
        },
        options: buildBreakdownOptions(prepared.pixelRatio)
    });

    chart.resize(prepared.width, prepared.height);
    return chart;
}

function updateProductionBreakdownChart(chart, metrics) {
    const prepared = syncChartCanvas(chart);
    chart.data.labels = [getText().chartTotal, getText().chartGood, getText().chartDefective];
    chart.data.datasets[0].data = [metrics.totalProduction, metrics.goodProducts, metrics.defectiveProducts];
    chart.data.datasets[0].backgroundColor = buildBreakdownGradients(prepared.context);
    chart.data.datasets[0].borderColor = getThemeTokens().breakdownBorders;
    chart.options = buildBreakdownOptions(prepared.pixelRatio);
    chart.update();
}

function buildQualityRatioChart(metrics) {
    const canvas = document.getElementById("qualityRatioChart");
    const prepared = prepareCanvas(canvas);
    const chart = new Chart(prepared.context, {
        type: "doughnut",
        data: {
            labels: [getText().chartGoodProducts, getText().chartDefectiveProducts],
            datasets: [{
                data: [metrics.goodProducts, metrics.defectiveProducts],
                backgroundColor: buildQualityGradients(prepared.context),
                borderColor: getThemeTokens().surfaceEdge,
                borderWidth: 6,
                spacing: 4,
                hoverOffset: 10
            }]
        },
        options: buildQualityOptions(metrics, prepared.pixelRatio)
    });

    chart.resize(prepared.width, prepared.height);
    return chart;
}

function updateQualityRatioChart(chart, metrics) {
    const prepared = syncChartCanvas(chart);
    chart.data.labels = [getText().chartGoodProducts, getText().chartDefectiveProducts];
    chart.data.datasets[0].data = [metrics.goodProducts, metrics.defectiveProducts];
    chart.data.datasets[0].backgroundColor = buildQualityGradients(prepared.context);
    chart.data.datasets[0].borderColor = getThemeTokens().surfaceEdge;
    chart.options = buildQualityOptions(metrics, prepared.pixelRatio);
    chart.update();
}

function buildOperationalTrendsChart(metrics) {
    const canvas = document.getElementById("operationalTrendsChart");
    const prepared = prepareCanvas(canvas);
    const chart = new Chart(prepared.context, {
        type: "line",
        data: {
            labels: metrics.operationalTrends.labels,
            datasets: buildTrendDatasets(prepared.context, metrics)
        },
        options: buildTrendOptions(metrics, prepared.pixelRatio)
    });

    chart.resize(prepared.width, prepared.height);
    return chart;
}

function updateOperationalTrendsChart(chart, metrics) {
    const prepared = syncChartCanvas(chart);
    chart.data.labels = metrics.operationalTrends.labels;
    chart.data.datasets = buildTrendDatasets(prepared.context, metrics);
    chart.options = buildTrendOptions(metrics, prepared.pixelRatio);
    chart.update();
}

function buildBreakdownOptions(pixelRatio) {
    const colors = getThemeTokens();
    const t = getText();
    const compact = window.innerWidth < 640;

    return {
        responsive: false,
        maintainAspectRatio: false,
        devicePixelRatio: pixelRatio,
        normalized: true,
        animation: {
            duration: 1200,
            easing: "easeOutQuart"
        },
        layout: {
            padding: { top: 22, right: compact ? 8 : 22, bottom: compact ? 22 : 14, left: compact ? 4 : 12 }
        },
        plugins: {
            tooltip: buildTooltipTheme()
        },
        scales: {
            x: {
                alignToPixels: true,
                title: {
                    display: true,
                    text: t.productionStates,
                    color: colors.labelColor,
                    padding: { top: compact ? 10 : 16 },
                    font: { family: "IBM Plex Mono", size: compact ? 10 : 12, weight: "600" }
                },
                ticks: {
                    color: colors.axisStrong,
                    font: { size: compact ? 10.5 : 12.5, weight: "700" },
                    padding: compact ? 8 : 12,
                    maxRotation: compact ? 28 : 0,
                    minRotation: 0,
                    autoSkip: false
                },
                grid: { display: false, drawBorder: false },
                border: { display: false }
            },
            y: {
                alignToPixels: true,
                beginAtZero: true,
                suggestedMax: 1350,
                title: {
                    display: true,
                    text: t.unitsProcessed,
                    color: colors.labelColor,
                    padding: { bottom: 8 },
                    font: { family: "IBM Plex Mono", size: compact ? 10 : 12, weight: "600" }
                },
                ticks: {
                    color: colors.tickColor,
                    font: { size: compact ? 10 : 11.5, weight: "600" },
                    padding: compact ? 6 : 12,
                    maxTicksLimit: compact ? 5 : 7,
                    callback: (value) => Number(value).toLocaleString(currentLanguage === "ar" ? "ar-EG" : "en-US")
                },
                grid: {
                    lineWidth: 1,
                    color: colors.gridColor,
                    drawTicks: false
                },
                border: { display: false }
            }
        }
    };
}

function buildQualityOptions(metrics, pixelRatio) {
    const colors = getThemeTokens();
    const t = getText();

    return {
        responsive: false,
        maintainAspectRatio: false,
        devicePixelRatio: pixelRatio,
        normalized: true,
        cutout: "72%",
        radius: "96%",
        layout: {
            padding: 20
        },
        animation: {
            animateRotate: true,
            animateScale: true,
            duration: 1300,
            easing: "easeOutCubic"
        },
        plugins: {
            tooltip: buildTooltipTheme(),
            centerTextPlugin: {
                labelText: t.quality,
                valueText: formatPercent(metrics.efficiencyRate),
                captionText: t.goodYieldCaption,
                labelColor: colors.labelColor,
                valueColor: colors.titleColor,
                captionColor: colors.tickColor,
                labelFont: '600 12px "IBM Plex Mono"',
                valueFont: '700 34px "Plus Jakarta Sans"',
                captionFont: '500 12px "Plus Jakarta Sans"'
            }
        }
    };
}

function buildTrendOptions(metrics, pixelRatio) {
    const colors = getThemeTokens();
    const energyAxis = getEnergyAxisBounds(metrics);
    const t = getText();
    const compact = window.innerWidth < 640;

    return {
        responsive: false,
        maintainAspectRatio: false,
        devicePixelRatio: pixelRatio,
        normalized: true,
        interaction: {
            mode: "index",
            intersect: false
        },
        animation: {
            duration: 1300,
            easing: "easeOutQuart"
        },
        layout: {
            padding: { top: 22, right: compact ? 6 : 16, bottom: compact ? 22 : 12, left: compact ? 4 : 12 }
        },
        elements: {
            line: {
                borderCapStyle: "round",
                borderJoinStyle: "round"
            },
            point: {
                hitRadius: 14,
                hoverBorderWidth: 2
            }
        },
        plugins: {
            tooltip: buildTooltipTheme()
        },
        scales: {
            x: {
                alignToPixels: true,
                ticks: {
                    color: colors.axisStrong,
                    padding: compact ? 8 : 10,
                    font: { size: compact ? 10 : 12.5, weight: "700" },
                    maxRotation: compact ? 28 : 0,
                    autoSkip: false
                },
                grid: { display: false, drawBorder: false },
                border: { display: false }
            },
            yEnergy: {
                alignToPixels: true,
                position: "left",
                beginAtZero: false,
                min: energyAxis.min,
                max: energyAxis.max,
                title: {
                    display: true,
                    text: t.energyAxis,
                    color: colors.labelColor,
                    padding: { bottom: 10 },
                    font: { family: "IBM Plex Mono", size: compact ? 10 : 12, weight: "600" }
                },
                ticks: {
                    color: colors.tickColor,
                    padding: compact ? 6 : 12,
                    maxTicksLimit: compact ? 5 : 7,
                    font: { size: compact ? 10 : 11.5, weight: "600" },
                    callback: (value) => Number(value).toLocaleString(currentLanguage === "ar" ? "ar-EG" : "en-US")
                },
                grid: {
                    lineWidth: 1,
                    color: colors.gridColor,
                    drawTicks: false
                },
                border: { display: false }
            },
            yOps: {
                alignToPixels: true,
                position: "right",
                beginAtZero: true,
                min: 0,
                max: getOpsAxisMax(metrics),
                title: {
                    display: true,
                    text: t.opsAxis,
                    color: colors.labelColor,
                    padding: { bottom: 10 },
                    font: { family: "IBM Plex Mono", size: compact ? 10 : 12, weight: "600" }
                },
                ticks: {
                    color: colors.tickColor,
                    padding: compact ? 6 : 12,
                    maxTicksLimit: compact ? 5 : 7,
                    stepSize: compact ? undefined : 2,
                    font: { size: compact ? 10 : 11.5, weight: "600" }
                },
                grid: {
                    drawOnChartArea: false,
                    drawTicks: false
                },
                border: { display: false }
            }
        }
    };
}

function buildTrendDatasets(context, metrics) {
    const colors = getThemeTokens();
    const t = getText();

    return [
        {
            label: t.chartEnergy,
            data: metrics.operationalTrends.energy,
            borderColor: colors.accentBase,
            backgroundColor: createAreaGradient(context, colors.accentAreaTop, colors.accentAreaBottom),
            fill: true,
            tension: 0.42,
            borderWidth: 3.2,
            pointRadius: 0,
            pointHoverRadius: 6,
            pointHoverBackgroundColor: colors.pointLight,
            pointHoverBorderColor: colors.accentBase,
            pointHoverBorderWidth: 2,
            yAxisID: "yEnergy"
        },
        {
            label: t.chartFailures,
            data: metrics.operationalTrends.failures,
            borderColor: colors.dangerBase,
            backgroundColor: createAreaGradient(context, colors.dangerAreaTop, colors.dangerAreaBottom),
            fill: false,
            tension: 0.38,
            borderWidth: 2.4,
            pointRadius: 4,
            pointHoverRadius: 6,
            pointBackgroundColor: colors.dangerBase,
            pointBorderColor: colors.pointLight,
            pointBorderWidth: 2,
            yAxisID: "yOps"
        },
        {
            label: t.chartWorkingHours,
            data: metrics.operationalTrends.workingHours,
            borderColor: colors.warningBase,
            backgroundColor: createAreaGradient(context, colors.warningAreaTop, colors.warningAreaBottom),
            fill: false,
            tension: 0.38,
            borderWidth: 2.4,
            pointRadius: 4,
            pointHoverRadius: 6,
            pointStyle: "rectRot",
            pointBackgroundColor: colors.warningBase,
            pointBorderColor: colors.pointWarm,
            pointBorderWidth: 2,
            yAxisID: "yOps"
        }
    ];
}

function buildBreakdownGradients(context) {
    const colors = getThemeTokens();
    return [
        createVerticalGradient(context, colors.neutralLight, colors.neutralDark),
        createVerticalGradient(context, colors.accentLight, colors.accentDark),
        createVerticalGradient(context, colors.dangerLight, colors.dangerDark)
    ];
}

function buildQualityGradients(context) {
    const colors = getThemeTokens();
    return [
        createVerticalGradient(context, colors.accentLight, colors.accentDark),
        createVerticalGradient(context, colors.dangerLight, colors.dangerDark)
    ];
}

function buildTooltipTheme() {
    const colors = getThemeTokens();

    return {
        backgroundColor: colors.tooltipBackground,
        titleColor: colors.titleColor,
        bodyColor: colors.bodyColor,
        borderColor: colors.tooltipBorder,
        borderWidth: 1,
        padding: 16,
        cornerRadius: 18,
        displayColors: true,
        boxWidth: 11,
        boxHeight: 11,
        boxPadding: 6,
        usePointStyle: true,
        titleFont: { size: 14, weight: "700" },
        bodyFont: { size: 12.5, weight: "600" }
    };
}

function prepareCanvas(canvas) {
    const wrapper = canvas.parentElement;
    const styles = window.getComputedStyle(wrapper);
    const width = Math.max(Math.floor(wrapper.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight)), 280);
    const height = Math.max(Math.floor(wrapper.clientHeight - parseFloat(styles.paddingTop) - parseFloat(styles.paddingBottom)), 240);

    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    canvas.width = width;
    canvas.height = height;

    return {
        context: canvas.getContext("2d", { alpha: true }),
        width,
        height,
        pixelRatio: getChartPixelRatio()
    };
}

function syncChartCanvas(chart) {
    const prepared = prepareCanvas(chart.canvas);
    chart.options.devicePixelRatio = prepared.pixelRatio;
    chart.resize(prepared.width, prepared.height);
    return prepared;
}

function scheduleChartRefresh() {
    if (currentMetrics) {
        buildCharts(currentMetrics);
    }
}

function createVerticalGradient(context, startColor, endColor) {
    const gradient = context.createLinearGradient(0, 0, 0, context.canvas.height);
    gradient.addColorStop(0, startColor);
    gradient.addColorStop(1, endColor);
    return gradient;
}

function createAreaGradient(context, startColor, endColor) {
    const gradient = context.createLinearGradient(0, 0, 0, context.canvas.height);
    gradient.addColorStop(0, startColor);
    gradient.addColorStop(1, endColor);
    return gradient;
}

function animateValue(element, target, format, startValue = 0) {
    if (target === null || target === undefined || Number.isNaN(Number(target))) {
        element.dataset.currentValue = "0";
        element.textContent = formatMetric(target, format, false);
        return;
    }

    const duration = 900;
    const startTime = performance.now();
    const start = Number.isFinite(startValue) ? startValue : 0;
    const end = Number.isFinite(Number(target)) ? Number(target) : 0;

    function frame(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentValue = start + (end - start) * eased;
        element.textContent = formatMetric(currentValue, format, progress < 1);

        if (progress < 1) {
            requestAnimationFrame(frame);
            return;
        }

        element.dataset.currentValue = String(end);
        element.textContent = formatMetric(end, format, false);
    }

    requestAnimationFrame(frame);
}

function formatMetric(value, format, isAnimating) {
    if (value === null || value === undefined || Number.isNaN(Number(value))) {
        return "N/A";
    }

    if (format === "percent") {
        return `${Number(value).toFixed(2)}%`;
    }

    if (format === "decimal") {
        return Number(value).toFixed(2);
    }

    if (format === "hours") {
        return `${Number(value).toFixed(2)} h`;
    }

    if (format === "energy") {
        return `${Number(value).toFixed(2)} kWh`;
    }

    if (format === "currency") {
        return `$${Number(value).toFixed(2)}`;
    }

    return Math.round(isAnimating ? value : Number(value)).toLocaleString("en-US");
}

function formatPercent(value) {
    return `${Number(value).toFixed(2)}%`;
}

function setInputStatus(message, state) {
    if (!inputStatus) {
        return;
    }

    if (inputStatus?.classList.contains("panel__note--fixed")) {
        setFixedStatusPills();
        return;
    }

    inputStatus.textContent = message;
    inputStatus.classList.remove("panel__note--error", "panel__note--success");

    if (state === "error") {
        inputStatus.classList.add("panel__note--error");
    } else if (state === "success") {
        inputStatus.classList.add("panel__note--success");
    }
}

function setAccessStatus(message, state) {
    if (!accessStatus) {
        return;
    }

    if (accessStatus?.classList.contains("panel__note--fixed")) {
        setFixedStatusPills();
        return;
    }

    accessStatus.textContent = message;
    accessStatus.classList.remove("panel__note--success", "panel__note--error");

    if (state === "success") {
        accessStatus.classList.add("panel__note--success");
    } else if (state === "error") {
        accessStatus.classList.add("panel__note--error");
    }
}

function setLoginStatus(message, state) {
    loginStatus.textContent = message;
    loginStatus.classList.remove("auth-status--error", "auth-status--success");

    if (state === "error") {
        loginStatus.classList.add("auth-status--error");
    } else if (state === "success") {
        loginStatus.classList.add("auth-status--success");
    }
}

function setSignupStatus(message, state) {
    signupStatus.textContent = message;
    signupStatus.classList.remove("auth-status--error", "auth-status--success");

    if (state === "error") {
        signupStatus.classList.add("auth-status--error");
    } else if (state === "success") {
        signupStatus.classList.add("auth-status--success");
    }
}

function setAuthView(view) {
    const isLoginView = view === "login";

    loginPanel.hidden = !isLoginView;
    signupPanel.hidden = isLoginView;
    loginPanel.classList.toggle("auth-panel--active", isLoginView);
    signupPanel.classList.toggle("auth-panel--active", !isLoginView);
    loginTabButton.classList.toggle("auth-tab--active", isLoginView);
    signupTabButton.classList.toggle("auth-tab--active", !isLoginView);
    loginTabButton.setAttribute("aria-selected", String(isLoginView));
    signupTabButton.setAttribute("aria-selected", String(!isLoginView));
}

function getStoredUsers() {
    const rawUsers = localStorage.getItem(STORAGE_USERS_KEY);

    if (!rawUsers) {
        return [];
    }

    try {
        const parsedUsers = JSON.parse(rawUsers);
        return Array.isArray(parsedUsers) ? parsedUsers : [];
    } catch (error) {
        return [];
    }
}

function saveStoredUsers(users) {
    localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
}

function getLocalDatabase() {
    const emptyDatabase = {
        users: [],
        telemetrySubmissions: [],
        aiSessions: [],
        activityLog: []
    };

    try {
        const parsed = JSON.parse(localStorage.getItem(STORAGE_DATABASE_KEY));
        return {
            users: Array.isArray(parsed?.users) ? parsed.users : [],
            telemetrySubmissions: Array.isArray(parsed?.telemetrySubmissions) ? parsed.telemetrySubmissions : [],
            aiSessions: Array.isArray(parsed?.aiSessions) ? parsed.aiSessions : [],
            activityLog: Array.isArray(parsed?.activityLog) ? parsed.activityLog : []
        };
    } catch (error) {
        return emptyDatabase;
    }
}

function saveLocalDatabase(database) {
    localStorage.setItem(STORAGE_DATABASE_KEY, JSON.stringify(database));
}

function saveUserToDatabase(user) {
    const database = getLocalDatabase();
    const safeUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        passwordMasked: user.passwordMasked || "********",
        passwordHash: user.passwordHash || "",
        createdAt: user.createdAt,
        updatedAt: new Date().toISOString()
    };
    const existingIndex = database.users.findIndex((item) => item.email === safeUser.email);

    if (existingIndex >= 0) {
        database.users[existingIndex] = { ...database.users[existingIndex], ...safeUser };
    } else {
        database.users.push(safeUser);
    }

    saveLocalDatabase(database);
    persistRecordToDatabaseFile("users", safeUser);
}

function saveTelemetrySubmissionToDatabase(inputData, metrics) {
    const database = getLocalDatabase();
    database.telemetrySubmissions.push({
        id: crypto.randomUUID ? crypto.randomUUID() : `telemetry-${Date.now()}`,
        createdAt: new Date().toISOString(),
        user: currentAuth ? {
            name: currentAuth.name,
            email: currentAuth.email
        } : null,
        inputData: { ...inputData },
        advancedMetrics: {
            oee: metrics.oee,
            availability: metrics.availability,
            performance: metrics.performance,
            qualityRate: metrics.qualityRate,
            energyForGoodUnits: metrics.energyForGoodUnits,
            energyWasteKwh: metrics.energyWasteKwh,
            energyWasteCost: metrics.energyWasteCost,
            energyWastePercent: metrics.energyWastePercent,
            mtbf: metrics.mtbf,
            mttr: metrics.mttr,
            failureRate: metrics.failureRate,
            revenue: metrics.revenue,
            productionCost: metrics.productionCost,
            grossProfit: metrics.grossProfit,
            lossFromDefects: metrics.lossFromDefects,
            profitMargin: metrics.profitMargin,
            costOfPoorQuality: metrics.costOfPoorQuality
        }
    });

    database.telemetrySubmissions = database.telemetrySubmissions.slice(-50);
    saveLocalDatabase(database);
    persistRecordToDatabaseFile("telemetry", database.telemetrySubmissions.at(-1));
}

function saveAdvisorSessionToDatabase(metrics, answers, recommendations) {
    const database = getLocalDatabase();
    database.aiSessions.push({
        id: crypto.randomUUID ? crypto.randomUUID() : `ai-session-${Date.now()}`,
        createdAt: new Date().toISOString(),
        user: currentAuth ? {
            name: currentAuth.name,
            email: currentAuth.email
        } : null,
        telemetrySummary: metrics ? {
            oee: metrics.oee,
            defectRate: metrics.defectRate,
            energyWasteKwh: metrics.energyWasteKwh,
            energyWasteCost: metrics.energyWasteCost,
            mtbf: metrics.mtbf,
            mttr: metrics.mttr
        } : null,
        answers: answers.map((answer) => ({
            question: answer.questionText,
            answer: answer.answerLabel,
            value: answer.answerValue
        })),
        recommendations: recommendations.map((item) => ({
            title: item.title,
            description: item.description,
            icon: item.icon
        }))
    });

    database.aiSessions = database.aiSessions.slice(-50);
    saveLocalDatabase(database);
    persistRecordToDatabaseFile("ai-sessions", database.aiSessions.at(-1));
}

function recordDatabaseEvent(type, details = {}) {
    const database = getLocalDatabase();
    database.activityLog.push({
        id: crypto.randomUUID ? crypto.randomUUID() : `activity-${Date.now()}`,
        type,
        details,
        createdAt: new Date().toISOString()
    });
    database.activityLog = database.activityLog.slice(-100);
    saveLocalDatabase(database);
    persistRecordToDatabaseFile("activity", database.activityLog.at(-1));
}

function persistRecordToDatabaseFile(routeName, record) {
    if (!record) {
        return;
    }

    const endpoint = window.location.protocol === "file:"
        ? `${DATABASE_API_BASE_URL}/${routeName}`
        : `/api/database/${routeName}`;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 1500);

    fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
        signal: controller.signal
    })
        .catch(() => {
            // LocalStorage already keeps a browser copy if the SQL API is not running.
        })
        .finally(() => {
            window.clearTimeout(timeoutId);
        });
}

async function hashSensitiveValue(value) {
    try {
        if (crypto?.subtle) {
            const encoded = new TextEncoder().encode(value);
            const digest = await crypto.subtle.digest("SHA-256", encoded);
            return Array.from(new Uint8Array(digest))
                .map((byte) => byte.toString(16).padStart(2, "0"))
                .join("");
        }
    } catch (error) {
        // file:// can restrict Web Crypto in some browsers, so use a deterministic fallback for demo storage.
    }

    return `fallback-${btoa(unescape(encodeURIComponent(value))).replace(/=+$/, "")}`;
}

function maskPassword(password) {
    const length = clamp(password.length, 6, 12);
    return "â€¢".repeat(length);
}

function validateSignupInput(name, email, password) {
    if (!name || !email || !password) {
        return currentLanguage === "ar" ? "ط£ظƒظ…ظ„ ظƒظ„ ط­ظ‚ظˆظ„ ط¥ظ†ط´ط§ط، ط§ظ„ط­ط³ط§ط¨ ط£ظˆظ„ظ‹ط§." : "Complete all sign up fields before creating an account.";
    }

    if (name.length < 2) {
        return currentLanguage === "ar" ? "ط§ظ„ط§ط³ظ… ظٹط¬ط¨ ط£ظ† ظٹط­طھظˆظٹ ط¹ظ„ظ‰ ط­ط±ظپظٹظ† ط¹ظ„ظ‰ ط§ظ„ط£ظ‚ظ„." : "Name must contain at least 2 characters.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return currentLanguage === "ar" ? "ط£ط¯ط®ظ„ ط¨ط±ظٹط¯ظ‹ط§ ط¥ظ„ظƒطھط±ظˆظ†ظٹظ‹ط§ طµط­ظٹط­ظ‹ط§." : "Enter a valid email address.";
    }

    if (password.length < 6) {
        return currentLanguage === "ar" ? "ظƒظ„ظ…ط© ط§ظ„ظ…ط±ظˆط± ظٹط¬ط¨ ط£ظ† طھظƒظˆظ† 6 ط£ط­ط±ظپ ط¹ظ„ظ‰ ط§ظ„ط£ظ‚ظ„." : "Password must be at least 6 characters long.";
    }

    return "";
}

function getOpsAxisMax(metrics) {
    const maxFailure = Math.max(...metrics.operationalTrends.failures, 0);
    const maxHours = Math.max(...metrics.operationalTrends.workingHours, 0);
    return Math.max(10, Math.ceil(Math.max(maxFailure, maxHours) + 1));
}

function getEnergyAxisBounds(metrics) {
    const maxEnergy = Math.max(...metrics.operationalTrends.energy, 0);

    if (maxEnergy === 0) {
        return { min: 0, max: 100 };
    }

    return { min: 0, max: Math.ceil(maxEnergy * 1.2) };
}

function getChartPixelRatio() {
    return clamp(window.devicePixelRatio || 1, 1, 2.5);
}

function getThemeTokens() {
    const styles = getComputedStyle(document.documentElement);

    return {
        accentBase: styles.getPropertyValue("--accent").trim(),
        accentDark: styles.getPropertyValue("--accent-strong").trim(),
        accentLight: styles.getPropertyValue("--accent").trim(),
        accentAreaTop: toAlpha(styles.getPropertyValue("--accent").trim(), 0.28),
        accentAreaBottom: toAlpha(styles.getPropertyValue("--accent").trim(), 0.02),
        dangerBase: styles.getPropertyValue("--danger").trim(),
        dangerDark: styles.getPropertyValue("--danger").trim(),
        dangerLight: lightenHex(styles.getPropertyValue("--danger").trim(), 0.18),
        dangerAreaTop: toAlpha(styles.getPropertyValue("--danger").trim(), 0.16),
        dangerAreaBottom: toAlpha(styles.getPropertyValue("--danger").trim(), 0.01),
        warningBase: styles.getPropertyValue("--warning").trim(),
        warningAreaTop: toAlpha(styles.getPropertyValue("--warning").trim(), 0.18),
        warningAreaBottom: toAlpha(styles.getPropertyValue("--warning").trim(), 0.02),
        neutralLight: lightenHex(styles.getPropertyValue("--neutral").trim(), 0.16),
        neutralDark: styles.getPropertyValue("--neutral").trim(),
        breakdownBorders: [
            lightenHex(styles.getPropertyValue("--neutral").trim(), 0.12),
            lightenHex(styles.getPropertyValue("--accent").trim(), 0.08),
            lightenHex(styles.getPropertyValue("--danger").trim(), 0.08)
        ],
        labelColor: styles.getPropertyValue("--text-muted").trim(),
        tickColor: styles.getPropertyValue("--text-soft").trim(),
        axisStrong: styles.getPropertyValue("--text").trim(),
        titleColor: styles.getPropertyValue("--text").trim(),
        bodyColor: styles.getPropertyValue("--text-soft").trim(),
        gridColor: styles.getPropertyValue("--grid").trim(),
        surfaceEdge: document.documentElement.dataset.theme === "light" ? "rgba(255,255,255,0.96)" : "rgba(6,17,31,0.92)",
        tooltipBackground: document.documentElement.dataset.theme === "light" ? "rgba(255,255,255,0.98)" : "rgba(4,12,24,0.98)",
        tooltipBorder: styles.getPropertyValue("--border-strong").trim(),
        pointLight: document.documentElement.dataset.theme === "light" ? "#ffffff" : "#f2fffe",
        pointWarm: document.documentElement.dataset.theme === "light" ? "#fffdf5" : "#fff5d8"
    };
}

function normalizeLegendColor(color) {
    return color.startsWith("linear-gradient") ? getThemeTokens().accentBase : color;
}

function lightenHex(value, amount) {
    if (!value.startsWith("#")) {
        return value;
    }

    const hex = value.replace("#", "");
    const bigint = parseInt(hex, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    const next = [r, g, b].map((channel) => Math.round(channel + (255 - channel) * amount));
    return `rgb(${next[0]}, ${next[1]}, ${next[2]})`;
}

function toAlpha(value, alpha) {
    if (value.startsWith("#")) {
        const hex = value.replace("#", "");
        const bigint = parseInt(hex, 16);
        const r = (bigint >> 16) & 255;
        const g = (bigint >> 8) & 255;
        const b = bigint & 255;
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    if (value.startsWith("rgb(")) {
        return value.replace("rgb(", "rgba(").replace(")", `, ${alpha})`);
    }

    return value;
}

function cloneDashboardData(data) {
    return { ...data };
}

function isZeroDashboardState(data) {
    return getNumericDashboardValues(data).every((value) => value === 0);
}

function getNumericDashboardValues(data) {
    return Object.entries(data)
        .filter(([, value]) => typeof value === "number")
        .map(([, value]) => value);
}

function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

function randomBetween(min, max) {
    return Math.random() * (max - min) + min;
}

function roundToOne(value) {
    return Math.round(value * 10) / 10;
}

function roundToTwo(value) {
    return Math.round(value * 100) / 100;
}


