// let math = Number(prompt("Enter the math mark?"));
// let phy = Number(prompt("Enter the phy mark?"));
// let chem = Number(prompt("Enter the chem mark?"));
// let average = (math+phy+chem)/3;
// if(average >= 85){
//     console.log(average);
//     console.log("You are schlored");
//     alert("Congrulation!" +average);
// }else{
//     alert("Sorry"+ average +"😒");
// }
//  let num1 = Number(prompt("Enyter num1"));
//  let num2 = Number(prompt("Enter num2"));
//  let num3;
//  num3= num1;
//  num1=num2;
//  num2=num3;
//  console.log(num1 , num2)
// let num = 100;
// let convertString = String(num);
// console.log(typeof(convertString));
// let firstValue = "true";
// let convetValue = Boolean(firstValue);
// console.log( typeof(convetValue))

// let num1 = Number(prompt("Enter a number"));
// num1++;
// console.log(num1)

// var firstName = prompt("Enter name");
// var a = firstName.length;
// console.log(a);
var a = Number(prompt("Enter a number?"))

const button = document.getElementById("js");
button.addEventListener("click",()=>{
    alert(`you entered a value ${a}`);
    let square = a**2;
    return square;

})