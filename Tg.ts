
// type Guard (Type Narrowing):
// type guard ek tech jissse ham runtime pe type check karke TS ko bata dete hai ki actual type kya hau

function print(val:string | number){
    if(typeof val ==="string"){
        console.log(val.toUpperCase())
    }else{
        console.log(val.toFixed(2))
    }
}

print("abc")

// in operator

type Dog={bark:()=>void}
type Car={meo:()=>void}

function cehcks(animal : Dog | Car){
    if("bark" in animal){
        animal.bark()
    }else{
        animal.meo()
    }
}

cehcks({
    bark:()=>console.log("start bark")
})

// custom guard type

function isString(val:unknown):val is string{
    return typeof val==="string"; // imp line 
}

// important line : Ts ko batana hai ki ye string hai 

//Use it

function pr(val:string|number){
    if(isString(val)){
        console.log(val.toUpperCase()) // string only
    }else{
        console.log(val.toFixed(2))
    }
}

//calling this thing
pr("hello")
pr(202)



//Type compatibility: ts mei compatibility strucute pe depend krti hai 
// name pe nai 

// isko bolte hai Structureal TYpeing

// basic comaptibility
type User={
    name:string;
};

let u1:User={name:"aamrdeep"}

let u2={name:"sr",age:32}

u1=u2 // it is allowed beacsue having extra propertu is not the error , ignore ho jata hai 

// u2 mei extra age hai 
// fir bhi it is compatible 


// Interface
interface A{
    name:string
}

interface B{
    name:string,age:number
}

let a:A;

let b:B={name:"string",age:3}

a=b // this si also allowed



// | Feature   | Type Guard          | Type Compatibility |
// | --------- | ------------------- | ------------------ |
// | Purpose   | Type identify karna | Types match karna  |
// | When used | Runtime check       | Assignment time    |
// | Example   | `typeof`, `in`      | object assign      |


//“Explain type guard and compatibility”
// Type gurad is used to narrow down types at runtime using checks like typeof, instance of, in;
// Type comstaiblity in ts IS structureal , meaning types are comapreede if theri struture donot matches not theri anmes
