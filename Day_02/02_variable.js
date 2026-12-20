/*2. JavaScript mein Variables ke types
JavaScript mein variables declare karne ke 3 keywords hote hain:
1. var
2. let
3. const*/

/*A. var
- var se variable declare kar sakte hain.
- Iski value change kar sakte hain.
- Isko same scope mein dobara declare bhi kar sakte hain.
- Ye function-scoped hota hai.*/

var name = "Suraj";

console.log(name);

name = "Rahul";

console.log(name);


/*B. let
- let se variable declare karte hain.
- Iski value change kar sakte hain.
- Same scope mein dobara declare nahi kar sakte.
- Ye block-scoped hota hai.*/

let age = 20;

console.log(age);

age = 22;

console.log(age);



/*C. const
- const se constant variable declare karte hain.
- Iski value dobara assign nahi kar sakte.
- Declare karte time value dena compulsory hai.
- Ye block-scoped hota hai.*/

const country = "India";

console.log(country);