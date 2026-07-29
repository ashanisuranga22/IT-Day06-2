class customer{
    name;
    age;
    address;


  constructor(name,age,address){
    this.name = name;
    this.age = age;
    this.address = address;
 }
}

let customer1 = new customer("Ashan",23,"Wariyapola");
console.log(customer1);

//--------------------------------------

let customer2 = {
    name = "Kasun",
    age= 20,
    address = "Galle"
};

console.log(customer2);