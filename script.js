// let ball = 60;
// ball = 10
// ball = 200
// if( ball >= 50){
//     console.log('prava olishga ruxsat bor');
// } else{
//     console.log("prava olishga ruxsat yo'q");
// }

// if(ball >= 90){
//     console.log('imtixonni muvaffaqiyatli bajardi');
// } else{
//     console.log("imtixonni muvaffaqiyatsiz bajardi");
// }



// //if1 Butun son berilgan, musbat bolsa 1 ga oshir, aks holda 2 ga kamaytir
// let num = 25;
// if( num > 0 ){
//     console.log(num + 1);
// } else{
//     console.log(num - 2);
// }



//if2 Ikkita son bor a va b, ularning eng kattasi topilsin
// let a = 5;
// let b = 9;
// if(a > b){
//     console.log('Eng katta son:', a);
// } else {
//     console.log('eng katta son:', b);
// }




//. Butun son berilgan. Agar, berilgan son musbat bo`lsa, 1 ga oshiring, agar manfiy bo`lsa 2 ga kamaytiring. Agar 0 ga teng bo`lsa, 10 ni o`zlashtirsin. Hosil bo`lgan sonni ekranga chiqaruvchi programma tuzilsin.
// let num = 12;
// if( num > 0 ){
//     console.log(num + 1);
// } 
// if( num < 0){
//     console.log(num - 2);
    
// }
// if( num = 0 ){
//     console.log(num = 10);
    
// }





// let temp = 34;

// if(temp < -5){
//   console.log('uyda qoling juda sovuq');
// }

// if(temp > 40){
//     console.log('uyda qoling juda issiq');
// }

// if(temp > 30 && temp < 40 ){
//     console.log('futbolka kiyib chiqing');
    
// }

// if(temp > 20 && temp < 30){
//     console.log('svetr kiyib chiqing');
    
// }

// if(temp > 10 && temp < 20){
//     console.log('jemfir kiyib chiqing');
    
// }

// if(temp > 0 && temp < 10){
//     console.log('jemfir va kurtka kiyib chiqing');
    
// }

// if(temp > -5 && temp < 0){
//     console.log('palto kiyib chiqing');
    
// }










// UYGA VAZIFA
// IF BO'YICHA MASALALAR:

//if1. Butun son berilgan. Agar, berilgan son musbat bo`lsa, 1 ga oshirilsin, aks holda o`zgartirilmasin. Hosil bo`lgan sonni ekranga chiqaruvchi programma tuzilsin.
// let a = 0;
// if(a > 0){
//     a = a + 1;
    
// }
// console.log(a);




//if2. Butun son berilgan. Agar, berilgan son musbat bo`lsa, 1 ga oshiring, agar manfiy bo`lsa 2 ga kamaytiring. Agar 0 ga teng bo`lsa, 10 ni o`zlashtirsin. Hosil bo`lgan sonni ekranga chiqaruvchi programma tuzilsin.
// let a = -5;
// if(a > 0){
//     console.log(a + 1);
    
// }
// else if(a < 0){
//     console.log(a - 2);
    
// }
// else if(a == 0){
//     console.log(a = 10);
    
// }



//if4. Ikkita butun son berilgan. Shu sonlarning kattasini aniqlovchi programma tuzilsin.
// let a = 22;
// let b = 22;
// if(a > b){
//     console.log(a);
    
// }else if(b > a){
//     console.log(b);
    
// }else {
//     console.log("Sonlar teng");
    
// }



// if5. Ikkita butun son berilgan. Shu sonlarning kichigini tartib raqamini aniqlovchi programma tuzilsin.
// let a = 12;
// let b = 5;
// if(a < b){
//     console.log(1); // a kichik, u 1-son
    
// } else if(a > b){
//     console.log(2); // b kichik, u 2-son
    
// } else{
//     console.log("Sonlar teng");
    
// }





//if6. Ikkita butun son berilgan. Shu sonlarning avval kattasini keyin kichigini ekranga chiqaruvchi programma tuzilsin.
// let a = 28;
// let b = 22;
// if(a > b){
//     console.log(a);
//     console.log(b);
// }else {
//     console.log(b);
//     console.log(a);
    
    
// }






// if7. A va B haqiqiy sonlari beringan. Shu sonlarni shunday o'zgartirish kerakki, A son kichik B son katta bo`lsin. A va B ning qiymati ekranga chiqarilsin.
// let a = 13;
// let b = 7;

// if(a > b){
//     let temp = a;
//     a = b;
//     b = temp;
// }
// console.log(a);
// console.log(b);




//if8. A va B butun sonlari berilgan. Agar o`zgaruvchilar o`zaro teng bo`lmasa, A va B o`zgaruvchilari ularning yig'indisini o`zlashtirsin. Agar teng bo`lsa, 0 ni o`zlashtirsin. A va B ning qiymati ekranga chiqarilsin.
// let A = 35;
// let B = 15;
// let D;

// if(A !== B){
//     D = A + B;
//     A = D;
//     B = D;
// }else {
//     A = 0;
//     B = 0;
// }
// console.log(A);
// console.log(B);



//if9. A va B butun sonlari berilgan. Agar o`zgaruvchilar o`zaro teng bo`lmasa, A va B bu sonlarning kattasini o`zlashtirsin. Agar teng bo`lsa, 0 ni o`zlashtirsin. A va B ning qiymati ekranga chiqarilsin.
// let a = 41; 
// let b = 11; 
// if(a === b){
//     a = 0;
//     b = 0;
// } else if(a > b){
//     b = a;
// }
// else{
//     a = b;
// }
// console.log(a);
// console.log(b);






//if10. Uchta son berilgan. Shu sonlarni kichigini aniqlovchi programma tuzilsin.
// let A = 5;
// let B = 10;
// let C =7;
// let min;
// if(A <= B && A <= C){
//     console.log(A);
    
// }
// else if(B <= A && B <= C){
//     console.log(B);
    
// }
// else {
//     console.log(C);
    
// }




//if11. Uchta son berilgan. Shu sonlarni o`ratachasi (ya'ni katta va kichik sonlar orasidagi son) ni aniqlovchi programma tuzilsin.
// let a = 2;
// let b = 40;
// let c = 20;
// if((a >= b && a <= c) || (a <= b && a >= c)){
//     console.log(a);
    
// }else if((b >= a && b <= c) || (b <= a && b >= c)){
//     console.log(b);
    
// }else {
//     console.log(c);
    
// }





//if12. Uchta son berilgan. Shu sonlarning yig'indisi eng katta bo'ladigan ikkitasini ekranga chiqaruvchi programma tuzilsin.
// let a = 11;
// let b = 6;
// let c = 33;
// if(a <= b && a <= c){
//     console.log(b, c);
    
// }
// else if(b <= a && b <= c){
//     console.log(a, c);
    
// }
// else{
//     console.log(a, b);
    
// }







//if13. A, B, C haqiqiy sonlari berilgan. Agar berilgan sonlar o`sish tartibida berilgan bo`lsa, sonlarni ikkilantiring, aks holda sonlarni ishorasi o'zgartirilsin. A, B, C ning qiymatlari ekranga chiqarilsin.

// let A = 5;
// let B = 10;
// let C = 7;
// if (A < B && B < C){
//     A *= 2;
//     B *= 2;
//     C *= 2;
// }else {
//     A = -A;
//     B = -B;
//     C = -C;     
// }
// console.log(A, B, C);






//if14. A, B, C haqiqiy sonlari berilgan. Agar berilgan sonlar o'sish yoki kamayish tartibida berilgan bo`lsa, sonlarni ikkilantiring, aks holda sonlarni ishorasi o'zgartirilsin. A, B, C ning qiymatlari ekranga chiqarilsin.

// let A = 20;
// let B = 30;
// let C = 40;
// if ((A > B && B > C) || (A < B && B < C)){
//     A *= 2;
//     B *= 2;
//     C *= 2;
// }else {
//     A = -A;
//     B = -B;
//     C = -C
// }
// console.log(A, B, C);





//if15. To`rtta butun son berilgan. Shu sonlarni uchtasi o`zaro teng, qolgan bittasini tartib raqami aniqlansin.
// let a = 7;
// let b = 7;
// let c = 7;
// let d = -2;

// if(a !== b && a !== c && a !== d){
//     console.log(1);
    
// }
// if(b !== a && b !== c && b !== d){
//     console.log(2);
    
// }
// if(c !== a && c !== b && c !==d){
//     console.log(3);
    
// }
// if(d !== a && d !== b && d !== c){
//     console.log(4);
    
// }





// if16. x haqiqiy soni berilgan. Quyidagi funksiya hisoblansin.

// agar x≤ 0 bo’lsa -x;
// agar 0<x<2; x^2
// agar x≥2 bo’lsa 4

// let x = 3;
// if(x <= 0){
//     console.log(-x);
    
// }
// else if(x >= 0 && x <= 2){
//     console.log(x ** 2);
    
// }
// else{
//     console.log(4);
    
// }



//if4. Uchta butun son berilgan. Shu sonlarni ikkitasi o`zaro teng, qolgan bittasini tartib raqami aniqlansin.
// let a = 13;
// let b = 0;
// let c = 13;
// if(a !== b && a !== c){
//     console.log(1);
    
// }
// if(b !== a && b !== c){
//     console.log(2);
    
// }
// if(c !== a && c !== b)
//     console.log(3);
    


