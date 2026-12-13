let marks = 95;

if (marks < 0 || marks > 100) {
    console.log("Invalid marks");
}
else if (marks >= 90 && marks <= 100) {
    console.log("Your grade golden A+");
}
else if (marks >= 80 && marks <= 90) {
    console.log("Your grade A+");
}
else if (marks >= 70 && marks < 80) {
    console.log("Your grade A");
}
else if (marks >= 60 && marks < 70) {
    console.log("Your grade A-");
}
else if (marks >= 50 && marks < 60) {
    console.log("Your grade B");
}
else if (marks >= 40 && marks < 50) {
    console.log("Your grade C");
}
else if (marks >= 33 && marks < 40) {
    console.log("Your grade D");
}
else {
    console.log("Your grade F");
}