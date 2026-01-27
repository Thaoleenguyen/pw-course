// in ra các ngày trong tuần 
// const today = 1; 
// if (today === 0) {
//     console.log("Hom nay la chu nhat");
// } else if (today === 1) {
//     console.log("Hom nay la thu hai");
// } else if (today === 2) {
//     console.log("Hom nay la thu ba");
// } else if (today === 3) {
//     console.log("Hom nay la thu tu");
// } else if (today === 4) {
//     console.log("Hom nay la thu nam");
// } else if (today === 5) {
//     console.log("Hom nay la thu sau");
// } else  {
//     console.log("Hom nay la thu bay"); }
//ternary operator
let today = 4;
let dayName = (today === 0) ? "Chu nhat" :
             (today ===1) ?  "thu hai" :
                (today ===2) ? "thu ba" :   
                    (today ===3) ? "thu tu" :
                        (today ===4) ? "thu nam" :
                            (today ===5) ? "thu sau" :
                                "thu bay";
console.log(dayName);