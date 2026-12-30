const lines = [
  { id: 1, item: "Toner",   qty: 2,  price: 45.00 },
  { id: 2, item: "",        qty: 5,  price: 3.50 },
  { id: 3, item: "Stapler", qty: -1, price: 8.00 },
  { id: 4, item: "Chairs",  qty: 4,  price: 0 },
  { id: 5, item: "", qty: 0, price: 0 }
];
let total = 0;

for (const line of lines) {
  let bFlag = true;
  if (line.qty <= 0) {
    console.log(`${line.id}: bad quantity`);
    bFlag = false;
  }
  if (line.price <= 0) {
    console.log(`${line.id}: bad price`);
    bFlag = false;
  }
  if (line.item == ``) {
    console.log(`${line.id}: blank name`);
    bFlag = false;
  }
  if (bFlag == true) {
		total += (line.price * line.qty);
  }
}

console.log(`total cost:  ${total}`);
