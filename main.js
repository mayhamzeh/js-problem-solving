// 1-Ask user for their name and age, then display a personalized message using console.log()
// var name=prompt('Enter Your Name');
// var age=prompt('Enter Your Age');
// var year= 2026-age;
// console.log(`Hello ${name}! You are ${age} years old and you were born around ${year}`);

// -----------------------------------------------

// 2-Currency converter: get amount in EGP, convert to USD, EUR, GBP. USD=47.22, EUR=54.35, GBP=61.95
// var EGP=Number(prompt('Enter The Amount in EGP'));
// var USD=EGP/47.22;
// var EUR=EGP/54.35;
// var GBP=EGP/61.95;
// console.log(`${EGP} EGP = $${USD.toFixed(2)} USD, €${EUR.toFixed(2)} EUR, £${GBP.toFixed(2)} GBP`);

// -----------------------------------------------

// 3-Get a number from user, check if it's even or odd, display result
// var number=Number(prompt('Enter The Number'))
// if(number%2==0){
// console.log(`${number} is an even number"`);
// }
// else{
// console.log(`${number} is an odd number"`);
// }

// -----------------------------------------------

// 4-Declare a variable hour and assign it a number between 0 and 23. Use an if-else if-else statement to log "Good morning!" (0-11), "Goodafternoon!" (12-17), 
// or "Good evening!" (18-23)
// var hour=prompt('Enter The Hour?')
// if(hour>=0 && hour<12){
// console.log(`Good morning!`);
// }
// else if(hour>=12&& hour<18){
//     console.log(`Good afternoon!`);
// }
// else if(hour>=18 && hour<23){
//     console.log(`Good evening!`);
// }

// -----------------------------------------------

// 5-Ask for three subject scores, calculate average and display pass/fail status (pass >= 50)
// var score1=Number(prompt('Enter Your First Score'))
// var score2=Number(prompt('Enter Your Second Score'))
// var score3=Number(prompt('Enter Your Third Score'))
// var average=(score1+score2+score3)/3;
// if(average>=50){
//     console.log(`Average: ${average.toFixed(2)}, Status: Pass"`);
// }else{
//         console.log(`Average: ${average}, Status: Fail"`);
// }

// -----------------------------------------------

// 6-Get two numbers and an operator (+,-,*,/), perform calculation and display result
// var num1=Number(prompt('Enter Your First Number'))
// var num2=Number(prompt('Enter Your Second Number'))
// var operator=prompt('Enter The Operator')
// switch (operator) {
//     case '+':
//         console.log(`${num1} + ${num2} = `+ (num1+num2));
//         break;
//       case '-':
//         console.log(`${num1} - ${num2} = `+ (num1-num2));
//         break;
//       case '*':
//         console.log(`${num1} * ${num2} = `+ (num1*num2));
//         break;
//       case '/':
//         if(num2==0){
//             console.log(`${num2} is ZERO!!`);
//         }
//         else{
//             console.log(`${num1} / ${num2} = `+ (num1/num2));
//         }
//         break;
//     default:
//         console.log(`Invalid Input`);
//         break;
// }

// -----------------------------------------------

// 7-Get a number, print its multiplication table from 1 to 10 with formatting
// var number=Number(prompt('Enter Your Number'))
// for(var i=1; i<=10; i++){
// console.log(`${number} * ${i} = `+(number * i));
// }

// -----------------------------------------------

// 8-Use a for loop to print even numbers from 2 to 10
// var result=''
// for(var i=2; i<=10; i++){
//     if(i%2==0){
//         result+=i
//     }
// }
// console.log(result);

// -----------------------------------------------

// 9-Use a for loop to calculate the factorial of 5 (5*4*3*2*1). Log the final result, not the intermediate steps
// var result = 1
// for (var i = 5; i >= 1; i--) {
//     result *= i
// }
// console.log(result);

// -----------------------------------------------

// 10-Use a while loop to find the smallest integer n such that n * n is greater than 50. Log n
// var max = 50
// var n = 1
// while (max > (n * n)) {
//     n++
// }
// console.log(n);

// -----------------------------------------------

// 11-Get two numbers from user, swap their values without using a third variable, display them after swapping
// var num1=Number(prompt('Enter Your First Number'))
// var num2=Number(prompt('Enter Your Second Number'))
// num1= num1+num2 
// num2=num1-num2  
// num1=num1-num2
// console.log(`After Swapping: num1=${num1}, num2=${num2}`);

// -----------------------------------------------

// 12-Get user age and ticket status, determine if can enter movie (age >= 18 OR hasTicket)
// var age = prompt('Enter Your Age')
// var hasTicket = prompt('Do you have a ticket? Enter yes or no')
// if (age >= 18 || hasTicket.toLowerCase() == 'yes') {
//     console.log(`Access granted: true`);
// }
// else {
//     console.log(`Access granted: false`);
// }

// -----------------------------------------------

// 13-Get three numbers, find and display the largest using nested if statements
// var num1=Number(prompt('Enter Your First Number'))
// var num2=Number(prompt('Enter Your Second Number'))
// var num3=Number(prompt('Enter Your Third Number'))
// if(num1>num2 &&num1>num3){
//     console.log(`Largest number is: ${num1}`);
// }
// else if(num2>num1 &&num2>num3){
//     console.log(`Largest number is: ${num2}`);
// }
// else if(num3>num1 &&num3>num2){
//     console.log(`Largest number is: ${num3}`);
// }

// -----------------------------------------------

// 14-Ask for hours worked and hourly rate, calculate salary with overtime (>40 hrs = 1.5x rate)
// var hours = Number(prompt('Enter Your Working Hours'));
// var rate = Number(prompt('Enter Your Hourly Rate'));

// var regular;
// var overtime = 0;

// if (hours > 40) {
//     regular = 40 * rate;
//     overtime = (hours - 40) * rate * 1.5;
// } else {
//     regular = hours * rate;
// }
// var total = regular + overtime;
// console.log(`Regular: $${regular}, Overtime: $${overtime}, Total: $${total}`);

// -----------------------------------------------

// 15-BMI Calculator: get weight(kg) and height(m), calculate BMI, categorize. Categories: Underweight(<18.5), Normal(18.5-24.9), Overweight(25-29.9), Obese(30+)
// var weight=prompt('Enter Your Weight in kg')
// var height=prompt('Enter Your Height in m')
// var BMI=weight/(height*height)
// if(BMI<18.5){
//     console.log(`Underweight`);
// }
// else if(BMI >=18.5 && BMI<=24.9){
//     console.log(`Normal Weight`);
// }
// else if(BMI >=25 && BMI<=29.9){
//     console.log(`Overweight`);
// }
// else{
// console.log(`Obese`);
// }

// -----------------------------------------------

// 16-Get purchase amount, calculate tax (10%), discount if > $100 (5% off), final price
// Subtotal: $120, Tax: $12, Discount: $6, Final: $126
// var amount=Number(prompt('Enter Your Purchase Amount'))
// var tax=(amount*10)/100
// var discount
// if(amount>100){
//  discount=(amount*5)/100
// }
// var finalPrice=amount+tax-discount
// console.log(`Subtotal: $${amount}, Tax: $${tax}, Discount: $${discount}, Final: $${finalPrice}`);

// -----------------------------------------------

// 17-Create a simple ATM: get operation (1:Balance, 2:Withdraw, 3:Deposit) and amount, process it
// var operation = Number(prompt('Enter Your Operation In Number(1:Balance, 2:Withdraw, 3:Deposit)'))
// var amount = Number(prompt('Enter Your Amount'))
// var currentBalance = Number(prompt('Enter Your Current Amount'))
// switch (operation) {
//     case 1: console.log(`Your balance is: $${currentBalance}`); break;
//     case 2: console.log(`Withdrew $${amount}. New balance: $${currentBalance = currentBalance - amount}`); break;
//     case 3: console.log(`Deposited $${amount}. New balance: $${currentBalance = currentBalance + amount}`); break;
//     default:
//         console.log('Invalid operation');
//         break;
// }

// -----------------------------------------------

// 18-Print numbers 1-100, but for multiples of 3 print 'Fizz', for 5 print 'Buzz', for both print 'FizzBuzz'
// var result = '';
// for (var i = 1; i <= 100; i++) {
//     if (i % 3 == 0 && i % 5 == 0) {
//         result += 'FizzBuzz ';
//     }
//     else if (i % 3 == 0) {
//         result += 'Fizz ';
//     }
//     else if (i % 5 == 0) {
//         result += 'Buzz ';
//     }
//     else {
//         result += i + ' ';
//     }
// }
// console.log(result);

// -----------------------------------------------

// 19-The Left Triangular Star Pattern involves printing a series of stars in a left-aligned triangular shape. As you progress through the pattern, thenumber of 
// stars per line increases incrementally, forming a triangular structure.
// var row=Number(prompt('Enter The Number Of Rows'))
// for(i=0; i<row; i++){
//     var star=""
//     for(j=0; j<(i+1); j++){
//     star+='*'
//     }
//     console.log(star);
// }

// -----------------------------------------------

// 20-Get a number from the user and add up all of its digits. Use a loop to take the digits one by one, convert each to a number, keep a running total, then display the sum.
// var number=prompt('Enter The Number')
// var sum=0
// for(i=0; i<number.length; i++){
//  sum+=Number(number[i])
// }
// console.log(`Sum of digits: ${sum}`);