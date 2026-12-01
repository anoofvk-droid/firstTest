// SET A

 const devices = [
    {
        id: 1, 
        name: "iPhone 14", 
        brand: "Apple", 
        price: 999, 
        inStock: 'yes', 
        features: {
            storage: "128GB", 
            batteryLife: "20"
        }
    },
    {
        id: 2, 
        name: "Galaxy S21", 
        brand: "Samsung", 
        price: 799, 
        inStock: 'No', 
        features: {
            storage: "256GB", 
            batteryLife: "22 "
        }
    },
    {
        id: 3, 
        name: "Pixel 7", 
        brand: "Google", 
        price: 599, 
        inStock: 'yes', 
        features: {
            storage: "128GB", 
            batteryLife: "24 "
        }
    },
    {
        id: 4, 
        name: "Surface Laptop 4", 
        brand: "Microsoft", 
        price: 1499, 
        inStock: 'yes', 
        features: {
            storage: "512GB", 
            batteryLife: "15 "
        }
    },
    {
        id: 5, 
        name: "MacBook Air", 
        brand: "Apple", 
        price: 999, 
        inStock: 'No', 
        features: {
            storage: "256GB", 
            batteryLife: "18 "
        }
    }
];
// 1.Print all device names.
console.log("----------Qn1---------");
devices.forEach(phn =>console.log(phn['name']));
// 2.Print all device names whose price is greater than $800.
console.log("----------Qn2---------");
devices.filter(phn=>phn['price']>800).forEach(phn=>console.log(phn['name']))

// 3.Print out-of-stock devices.
console.log("----------Qn3---------");
devices.filter(phn=>phn['inStock']=='No').forEach(phn=>console.log(phn['name']))
// 4.Find the device names with battery life greater than 20 hours.
console.log("----------Qn4---------");
devices.filter(phn=>phn.features['batteryLife']>20).forEach(phn=>console.log(phn['name']))
// 5.Calculate the total revenue generated when all available devices are sold out.
console.log("----------Qn5---------");
console.log(devices.reduce((a,b)=>a+b['price'],0));

console.log("-------------------------------------------------------------");
const employees = [
    { id: 1, name: "John", position: "Manager", salary: 60000, hired: true },
    { id: 2, name: "Sarah", position: "Developer", salary: 50000, hired: true },
    { id: 3, name: "Tom", position: "Designer", salary: 45000, hired: false },
    { id: 4, name: "Anna", position: "Tester", salary: 40000, hired: true },
    { id: 5, name: "Jack", position: "Developer", salary: 55000, hired: false }
];
// Questions:

// 1.Print all employee positions.
console.log("----------Qn1---------");
employees.forEach(emp=>console.log(emp['position']))

// 2.Find the name of the employee with the highest salary.
console.log("----------Qn2---------");
console.log(employees.reduce((p1,p2)=>p1['salary']>p2['salary']?p1:p2)['name']);

// 3.List all employees who are not hired.
console.log("----------Qn3---------");
employees.filter(emp=>emp['hired']==false).forEach(emp=>console.log(emp.name))

// 4.Write a function to add a new employee to the list.
console.log("----------Qn4---------");
employees.push({id:6,name:"jerry",position:"Developer",salary:50000,hired:true})
employees.forEach(emp=>console.log(emp))

// 5.Write a function to remove an employee by their ID.
console.log("----------Qn5---------");
employees.pop({id:6})
employees.forEach(emp=>console.log(emp))

// 6.Create a function to update an employee’s salary.
console.log("----------Qn6---------");
function update(id,salary){
    employees.find(emp=>emp['id']==id).salary=salary
}
update(3,1000)
console.log(employees.find(emp=>emp['id']==3));

// 7.List all employees with the position "Developer".
console.log("----------Qn7---------");
employees.filter(emp=>emp['position']=="Developer").forEach(emp=>console.log(emp['name'])
)
// 8.Calculate the total salary of all hired employees.
console.log("----------Qn8---------");
console.log(employees.filter(emp=>emp['hired']==true).reduce((x1,x2)=>x1+x2['salary'],0));

console.log("--------------------------------------------");
// 3. Find the sum of first N natural numbers using recursion

const prompt=require('prompt-sync')()
let num=Number(prompt("Enter a number: "));

function sum(n){
    if(n===0){
        return 0;
    }
    return n+sum(n-1);
}
console.log("Sum =", sum(num));