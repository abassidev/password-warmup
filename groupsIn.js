function groupsIn(password) {
    let low =false
    let cap =false
    let num =false
    let sym =false
    for (let i = 0; i < password.length; i++) {
        let ch = password[i];
        if (ch >= "a" && ch <= "z") {
            low = true
        } else if (ch >= "A" && ch <= "Z") {
            cap = true
        } else if (ch >= "0" && ch <= "9") {
            num = true
        } else {
            sym = true;
        }
    }
return {
  lowercase: low,
  uppercase: cap,
  digits: num,
  symbols: sym,
}
}
const check1 = groupsIn("abc");
console.log("abc");
console.log("lowercase:", check1.lowercase);
console.log("uppercase:", check1.uppercase);
console.log("digits:", check1.digits);
console.log("symbols:", check1.symbols);

const check2 = groupsIn("Abc123!");
console.log("Abc123!");
console.log("lowercase:", check2.lowercase);
console.log("uppercase:", check2.uppercase);
console.log("digits:", check2.digits);
console.log("symbols:", check2.symbols);

const check3 = groupsIn("");
console.log("(empty)");
console.log("lowercase:", check3.lowercase);
console.log("uppercase:", check3.uppercase);
console.log("digits:", check3.digits);
console.log("symbols:", check3.symbols);
