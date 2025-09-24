// interfaces

interface User{
    name: string,
    age: number,
    address?:Address
}
interface Address{
    city:string,
    country:string,
    pincode:number
}

let user1: User= {
    name:"Pushpanjay",
    age: 17,
    address:{
        city: "patna",
        country: "india",
        pincode: 420
    }

}

let user2: User= {
    name:"Harkirat",
    age: 27,
}



function isLegal(user: User): boolean{
    if(user.age>=18){
        return true;
    }else {
        return false;
    }
}

let ans1= isLegal(user1);
let ans2= isLegal(user2);
// console.log(ans1);
// console.log(ans2);











interface People{
    name: string,
    age:number,
    greet: ()=> string,

}

let person: People ={
    name:"KR$NA",
    age:30,
    greet:()=> {
        return "hello " + person.name;
    },
}

let greeting1= person.greet();
// console.log(greeting1)




// types


type Employee= {
    name: string,
    startDate: string
}
type Manager= {
    name: string,
    department: string
}

type TeamLead = Employee & Manager


let e: Employee ={
    name: "Pushpanjay",
    startDate:"01-09-2025"
}


let m: Manager ={
    name: "Harkirat",
    department:"Hiring Manager"
}


let t: TeamLead ={
    name: "Raman",
    startDate:"01-09-2025",
    department:"IT"
}






interface Customer{
    name: string,
    age:number,
}


function filterCustomer(customers: Customer[]): Customer[] {
    let ans: Customer[] = [];
    for (let i = 0; i < customers.length; i++) { 
        const customer = customers[i];
        if (customer && customer.age >= 18) { // guard against undefined(gpt helped)
            ans.push(customer);
        }
    }
    return ans;
}


const data: Customer[] = [{
    name: "Pushpanjay", age: 17

}];

console.log(filterCustomer(data));

