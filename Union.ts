// Union ka main kaam kya hai 

// Ek variable multiple types le sakta hai 
let Values:string|number;

Values="Amar";
Values=23;
// Values=true; // it will give error


// Intersections
// multiple types ko combine krna hai hamne

type A={
    name:string
}

type B={
    age:number
}

type User=A&B;

let user:User={
    name:"amar",
    age:24
}

console.log(user)



// literals : FIXED VALUES DEFINE KARNA NA CHANGE KRNA NA KUCH HOR KRNA
let status:"success"  | "error" |"loading";
status="success"; 
// status="fail"



// Type narrwoing 
// jab union type ko check krke specific type bana  deta hai 

function printId(id:string|number){
    if(typeof id === "string"){
        console.log(id.toUpperCase())
    }else{
        console.log(id.toFixed(2))
    }
}



// Type of Primitve check krne ke liye use hota hai 




/// IN operator : obejct me property exist krti hai ya nai cehck krta hai 

type Us = { name: string };
type Admin = { name: string; role: string };

function check(user: Us | Admin) {
  if ("role" in user) {
    console.log(user.role); // Admin
  } else {
    console.log(user.name); // Us
  }
}
check({name:"aman"})
check({ name: "rahul", role: "admin" });


// Instance of: Class ka object hai ya nai check krta hai 
class Dog{
    bark(){
        console.log("Bark")
    }
}

class Cat{
    meow(){
        console.log("Meow")
    }
}

function checkS(animal:Dog|Cat){
    if(animal instanceof Dog){
        animal.bark()
    }else{
        animal.meow()
    }
}

checkS(new Dog())
checkS(new Cat())

0