console.log(
  `\n----------------------- Part 1: Refactoring Old Code ------------------------`
);

const example1 = `ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor's Assistant,26`;
const example2 = `Index,Mass (kg),Spring 1 (m),Spring 2 (m)\n1,0.00,0.050,0.050\n2,0.49,0.066,0.066\n3,0.98,0.087,0.080\n4,1.47,0.116,0.108\n5,1.96,0.142,0.138\n6,2.45,0.166,0.158\n7,2.94,0.193,0.174\n8,3.43,0.204,0.192\n9,3.92,0.226,0.205\n10,4.41,0.238,0.232`;
const csvData = example1;

console.log(`\n---------------------- Old Code --------------------------`);
let cell1, cell2, cell3, cell4;

for (const str of csvData.split("\n")) {
  const cells = str.split(",");
  cell1 = cells[0];
  cell2 = cells[1];
  cell3 = cells[2];
  cell4 = cells[3];
  console.log(cell1, cell2, cell3, cell4);
}
console.log(
  `\n---------------------- Refactored Code --------------------------`
);
const rows = csvData.split("\n");
const csvTable = [];
for (const row of rows) {
  csvTable.push(row);
}
console.log(csvTable);
console.log(
  `\n----------------------- Console.table() version ------------------------`
);
console.table(csvTable);

console.log(
  `\n----------------------- Part 2: Expanding Functionality ------------------------`
);
let rowData = csvData.split("\n");
let headers = rowData[0].split(",");
let headersCount = headers.length;
let dataForTable = [];
dataForTable.push(headers);
for (let i = 1; i < rowData.length; i++) {
  const cells = rowData[i].split(",");
  const row = [];

  for (let j = 0; j < headersCount; j++) {
    row.push(cells[j]);
  }
  dataForTable.push(row);
}
console.log(dataForTable);
console.log(
  `\n----------------------- Console.table() version ------------------------`
);
console.table(dataForTable);

console.log(
  `\n----------------------- Part 3: Transforming Data ------------------------`
);
rowData = csvData.split("\n");
headers = rowData[0].split(",");
headersCount = headers.length;
dataForTable = [];

for (let i = 1; i < rowData.length; i++) {
  const cells = rowData[i].split(",");
  const row = {};

  for (let j = 0; j < headersCount; j++) {
    row[headers[j].toLowerCase()] = cells[j];
  }
  dataForTable.push(row);
}
console.log(dataForTable);
console.log(
  `\n----------------------- Console.table() version ------------------------`
);
console.table(dataForTable);
console.log(
  `\n----------------------- Part 4: Sorting and Manipulating Data ------------------------`
);
// remove the last element of the collection
dataForTable.pop();
//  add new element at a specific position of the collection
const newLineAtSpecificPosition = {
  id: "48",
  name: "Barry",
  occupation: "Runner",
  age: "25",
};
dataForTable.splice(1, 0, newLineAtSpecificPosition);
// add new element at the end of the collection
const newLineAtTheEnd = {
  id: "7",
  name: "Bilbo",
  occupation: "None",
  age: "111",
};
dataForTable.push(newLineAtTheEnd);
console.log(dataForTable);

//Calculate the average age of the group

console.log(
  `\n-----------------------Calculate average age of the group ------------------------`
);
let sumAge = 0;
for (const element of dataForTable) {
  sumAge += Number(element.age);
}
console.log(`\nSum ages is: ${sumAge}`);
console.log(`\nPeople in the group are: ${dataForTable.length}`);
const averageAge = sumAge / dataForTable.length;
console.log(
  `\nThe average age of the group is: ${averageAge} or ${Math.round(
    averageAge
  )} if rounded`
);

console.log(
  `\n----------------------- Part 5: Full Circle ------------------------`
);
let circleCsvData =
  Object.keys(dataForTable[0])
    .map((key) => key.at(0).toUpperCase() + key.slice(1)) // Capitalize the first character of each header
    .join(`,`) + "\n";
for (let i = 1; i < dataForTable.length; i++) {
  circleCsvData += Object.values(dataForTable[i]).join(`,`) + "\n";
}
console.log(`\nFull Circle csvData is:`);
console.log(`\n`);
console.log(circleCsvData);
