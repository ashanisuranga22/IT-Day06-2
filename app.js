// class customer{
//     name;
//     age;
//     address;


//   constructor(name,age,address){
//     this.name = name;
//     this.age = age;
//     this.address = address;
//  }
// }

// let customer1 = new customer("Ashan",23,"Wariyapola");
// console.log(customer1);

// //--------------------------------------

// let customer2 = {
//     name = "Kasun",
//     age= 20,
//     address = "Galle"
// };

// console.log(customer2);

// let customer2 = {
//   Name: "Kasun",
//   Age: 20,
//   Address: "Galle",
//   Salary: 50000,
//   items: [
//     {
//       id: 1,
//       name: "item1",
//       price: 1000
//     },

//     {
//       id: 2,
//       name: "item2",
//       price: 2000
//     },

//     {
//       id: 3,
//       name: "item3",
//       price: 3000
//     }
//   ],

//   father: {
//     name: "Sunil",
//     age: 50,
//     address: "Galle"

//   }
// };



// console.log(customer2.Name);
// console.log(customer2.Age);
// console.log(customer2.Address);
// console.log(customer2.Salary);
// console.log(customer2.items[2].name);
// console.log(customer2.father.name);


//DOM MANIPUATION

//document.write("<h2>Hello World</h2>");

// console.log(document.title);

// let Heading = document.getElementById("Heading");
// //Heading.innerText = "Ashan";
// //console.log(Heading);

// let number = 0;
// function increasevalue(){
//   Heading.innerText = "Ashan"+(++number);
//   console.log("Clicked");
// }

// function decreasevalue(){
//   Heading.innerText = "Ashan"+(--number);
// }

function changeHeading(){
  let txtInput = document.getElementById("inputText");
  let userInput = txtInput.value;
  console.log(userInput);
  let heading = document.getElementById("Heading");
  heading.innerText = userInput;
}

function btnSumOnAction(){
  let input01 = document.getElementById("txtInput01").value;
  let input02 = document.getElementById("txtInput02").value;

  let Sum = Number(input01) + Number(input02);

  document.getElementById("Heading").innerText="SUM: " + Sum;

  console.log(input01);
  console.log(input02);
  console.log(Sum);
}