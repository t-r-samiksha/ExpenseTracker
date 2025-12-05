export function parseReceiptText(text) {
  if (typeof text !== "string") return null;

  const lines = text
    .split("\n")
    .map(line => line.trim())
    .filter(line => line);

  console.log("🔍 OCR Lines:", lines); // For debugging

  // Store Name
  let storeName = "Unknown Store";
  for (let i = 0; i < Math.min(3, lines.length); i++) {
    if (isNaN(lines[i])) {
      storeName = lines[i];
      break;
    }
  }

  function formatinputdate(datestr){
    const date = datestr.slice(0,2);
    const month = datestr.slice(3,5);
    const yr = datestr.slice(6,10);
    // return `${yr}-${date}-${month}`
    return `${yr}-${month}-${date}`
  }

  // Date
  let date = "";
const dateRegex = /.*\b(\d{2}\D\d{2}\D\d{4}).*/;

for (let line of lines) {
  const match = line.match(dateRegex);
  if (match) {
    date = formatinputdate(match[1]);  // Captured date part
    break;
  }
}


  // Total (we look for a line that *starts* with "Total Rs")
  let total = "";
const reversedLines = [...lines].reverse();

for (let i = 0; i < reversedLines.length; i++) {
  const line = reversedLines[i];

  // Try to match total + number on same line
  const match = line.match(/.*total.*?(\d+(?:\.\d{1,2})?).*/i);
  if (match) {
    total = match[1];
    break;
  }

  // If not found, check previous line in reversed array (which is "next line" in original)
  const prevLine = reversedLines[i + 1];
  if (prevLine && /total/i.test(prevLine)) {
    // Check if current line (line) is a number only (likely total)
    if (/^\d+(\.\d{1,2})?$/.test(line.trim())) {
      total = line.trim();
      break;
    }
  }
}

console.log("Total:", total);


  // Category detection
  let category = "Others";

  const keywords = {
  Food: ['restaurant', 'cafe', 'hotel', 'coffee', 'food', 'dine', 'meal', 'pizza', 'burger', 'masala', 'bhavan',"dosai", "poori", "hotel", "restaurant", "meals", "masala"],
  Travel: ['uber', 'train', 'taxi', 'flight', 'bus', 'metro', 'cab', 'ride'],
  Groceries: ['supermarket', 'grocery', 'store', 'mart', 'vegetables', 'fruits', 'essentials'],
  Shopping: ['clothes', 'apparel', 'fashion', 'shoes', 'myntra', 'zara', 'lifestyle'],
  Utilities: ['electricity', 'water', 'bill', 'internet', 'recharge', 'broadband', 'power'],
  Rent: ['rent', 'landlord', 'lease'],
  Entertainment: ['movie', 'netflix', 'bookmyshow', 'theatre', 'concert', 'music'],
  Books: ['book', 'notebook', 'stationery', 'pens', 'library'],
  Others: []
};

  for (let [cat, words] of Object.entries(keywords)) {
    for (let line of lines) {
      if (words.some(word => line.toLowerCase().includes(word))) {
        category = cat;
        break;
      }
    }
    if (category !== "Others") break;
  }

  return {
    storeName,
    date,
    total,
    category,
  };
}
