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
//       pricfe: 2000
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

// 
let CustomerList = [];

function btnAddCustomerOnAction(){

}

function loadTable(){
  let tblCustomers = document.getElementById("tblCustomers");

  tblCustomers.innerHTML += `<tr>
                <td>Ashan</td>
                <td>Wariyapola</td>
                <td>23</td>
                <td>ashan@example.com</td>
                <td>50000</td>
            </tr>`

    console.log(tblCustomers);
}