console.log('===== ნაწილი 1 =====');
//ცვლადების შექმნა
const q1 = '9' + 1;
const q2 = '9' - 1;
const q3 = '3' * '3';
const q4 = 9 / '3' ;
const q5 ='ცხრა' - 1 ;
const q6 = 1 + 2 + '9';
const q7 = '9' + 1 + 2;
const q8 = true + 9;
const q9 = null + 9 ;
const q10 = undefined + 9 ;
//დამატებითი მაგალითები
const q11 = Number(true);
const q12 = String(456);
const q13 = parseFloat('12.34km');
//პროგნოზი
// 1.'91' string
// 2. 8 number
// 3. 9 number
// 4. 3 number
// 5. NaN number
// 6. '39' string
// 7. '912' string
// 8. 10 number
// 9. 9 number
// 10. NaN number
const correctPredictions = 10;


// ნომრის,შედეგის და ტიპის დაბეჭდვა
console.log('1)', q1, typeof q1);
console.log('2)', q2, typeof q2);
console.log('3)', q3, typeof q3);
console.log('4)', q4, typeof q4);
console.log('5)', q5, typeof q5);
console.log('6)', q6, typeof q6);
console.log('7)', q7, typeof q7);
console.log('8)', q8, typeof q8);
console.log('9)', q9, typeof q9);
console.log('10)', q10, typeof q10);
//დამატებითი მაგალითების დაბეჭდვა
console.log('11)', q11, typeof q11);
console.log('12)', q12, typeof q12);
console.log('13)', q13, typeof q13);
console.log('სწორი პროგნოზები:', correctPredictions, '/ 10');


console.log('===== ნაწილი 2 =====');

//კითხვები მომხმარებლისთვის
const  question1 = prompt("რას დააბრუნებს '6' + 2 ?");
console.log('კითხვა 1 — შენი პასუხი:', question1,'|', 'სწორი:',('6' + 2));

const  question2 = prompt("რას დააბრუნებს '6' - 2 ?");
console.log('კითხვა 2 — შენი პასუხი:', question2,'|', 'სწორი:',('6' - 2));

const  question3 = prompt("რას დააბრუნებს '6' * '2' ?");
console.log('კითხვა 3 — შენი პასუხი:', question3,'|', 'სწორი:',('6' * '2'));

console.log('===== ნაწილი 3 =====');
//მოგზაურობის კილომეტრები
const tripKmText = 120;
const extraKmText = '15.5 კმ';
const totalKm = tripKmText + parseFloat(extraKmText);
const totalKms = String(totalKm);
console.log('სულ კილომეტრი:', totalKms,typeof totalKm);

//დასასრული
alert('ვიქტორინა დასრულდა! პასუხები Console-ში შეამოწმე.');


