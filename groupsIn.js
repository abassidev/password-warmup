// Anything outside a-z, A-Z, and 0-9 (including spaces and "é") counts as a symbol.
function groupsIn(password) {
  let low = false;
  let cap = false;
  let num = false;
  let sym = false;

  for (let i = 0; i < password.length; i++) {
    let ch = password[i];
    if (ch >= "a" && ch <= "z") {
      low = true;
    } else if (ch >= "A" && ch <= "Z") {
      cap = true;
    } else if (ch >= "0" && ch <= "9") {
      num = true;
    } else {
      sym = true;
    }
  }

  return {
    lowercase: low,
    uppercase: cap,
    digits: num,
    symbols: sym,
  };
}

// Using "xyz" (without a, b, c) catches bugs like changing ch <= "z" to ch <= "c".
const check1 = groupsIn("xyz");
console.log("only lowercase (xyz):", check1.lowercase && !check1.uppercase && !check1.digits && !check1.symbols);

const check2 = groupsIn("XYZ");
console.log("only uppercase (XYZ):", !check2.lowercase && check2.uppercase && !check2.digits && !check2.symbols);

const check3 = groupsIn("789");
console.log("only digits (789):", !check3.lowercase && !check3.uppercase && check3.digits && !check3.symbols);

const check4 = groupsIn("!@#");
console.log("only symbols (!@#):", !check4.lowercase && !check4.uppercase && !check4.digits && check4.symbols);

const check5 = groupsIn("Abc123!");
console.log("all four groups:", check5.lowercase && check5.uppercase && check5.digits && check5.symbols);

const check6 = groupsIn("");
console.log("empty password:", !check6.lowercase && !check6.uppercase && !check6.digits && !check6.symbols);
