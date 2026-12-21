//grade.js-grade for a score 0 to 100
const score = 87;
let letter;

if (score >= 91) {
    letter = "A";
} else if (score >= 81) {
    letter = "B";
}else if (score >= 71) {
    letter = "C";
}else if (score >= 61) {
    letter = "D";
}else if (score >= 51) {
    letter = "E";
}else {
    letter = "F";
}

const result = score >= 51 ? "pass" : "fail";
console.log(`Score: ${score}, Letter: ${letter}, Result: ${result}`);

switch  (letter) {    
case "A":

console.log("Excellent work!");
 break;
    case "B":
        console.log("Good job!");
        break;
    case "C":
        console.log("You passed!");
        break;
    case "D":
        console.log("You barely passed.");
        break;
    case "E":
        console.log("You passed with a low grade.");
        break;
    case "F":
        console.log("You failed.");
        break;
    default:
        console.log("Invalid score.");
        break;
}
