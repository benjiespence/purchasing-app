const lines = [
  { id: 1, item: "Toner",   qty: 2,  price: 45.00 },
  { id: 2, item: "",        qty: 5,  price: 3.50 },
  { id: 3, item: "Stapler", qty: -1, price: 8.00 },
  { id: 4, item: "Chairs",  qty: 4,  price: 0 },
  { id: 5, item: "", qty: 0, price: 0 }
];
let total = 0;

function getProblems(n) {
  const problems = [];

  if (n.qty <= 0) {
    problems.push("Bad quantity");
  }
  if (n.price <= 0) {
    problems.push("Bad price");
  }
  if (n.item == ``) {
    problems.push("Bad item name");
  }
 
  return problems;
}

for (const line of lines) {
  const problems = getProblems(line);

  if (problems.length > 0) {
    for (const problem of problems) {
        console.log(`${line.id}: ${problem}`);
    }
  }
  else {
    total += (line.price * line.qty);
  }
}

if (total > 0) {
  console.log(`total cost:  ${total}`);
}

const goodLines = lines.filter(line => getProblems(line).length === 0);
console.log(`good lines: ${goodLines.length}`);

for (const line of goodLines) {
  console.log(line.id);
}

const stockedNames = lines.filter(line => line.qty > 0 && line.item > ``).map(line => line.item);
console.log(stockedNames);

const totalQty = lines.reduce((running, n) => running + n.qty, 0);
console.log(`Total Quantity: ${totalQty}`);
