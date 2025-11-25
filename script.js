document.write("hello world")
console.log("This is my system")
console.warn("dont touch my system")
console.error("command not found please enter correctly")

//variable declaration
/*

these are
multiple 
commands
*/
//let const var
let name1 = "nasrine"
console.log(name1)
let salary=85000
console.log(salary)

console.log(typeof(salary))

salary=100000
console.log(salary)
const pi=3.14
console.log(pi)
//pi=3.141870
console.log(pi)
//cannot reassign a const value
//pi=3.1418
//console.log(pi)

var isValid = false
console.log(isValid)

isValid = true 
console.log(isValid)

let myage
console.log(myage)//undefined

console.log(100+30)
console.log(100-30)
console.log(100/30)
console.log(100*30)
console.log(100%30)//modulus operator
console.log(100**30)//exponent

let a=10
let b=20
let c 
c=a+b
console.log(`sum of ${a} and ${b} is ${c}`)

c = a++
console.log(c)

let d = ++a
console.log(d)

let x = 5
// x = x+5
x+=5
console.log(x)
let y=6
y+=6
console.log(y)

//logical operators
//OR ||
// AND &&
// NOT !
let flag1=true
let flag2=false
console.log(flag1==flag2)//value comparison
console.log(flag1===flag2)//value and type

console.log((flag1!=flag2)||(2<3))
console.log((flag1!=flag2)&&(2<3))

//conditional statements
if (5>3){
    console.log("5 is greater than 3")
}
else if (5 ==3){
    console.log("5 is equal to 3")
}
else{
    console.log("5 is equal to 3")
}

let time = new Date().getHours()
console.log(time)

if(time<12){
    console.log("good morning")
}
else if(time<=18){
    console.log("good evening")
}

//loops statements
let sum=0
for(let i=0;i<=10;i++){
    sum+=i
}
console.log(sum)


//reference types
//objects
let student={
    name:"Asna",
    age:19,
    gender:'female'
}
console.log(student)
console.log(student.name)
console.log(student.gender)

const family = {
    members:5,
    females:2,
    males:3
}
console.log(family)
console.log(family.males)

//functions
function add(){
    let a=10
let b=20
let c 

c=a+b
console.log(`sum of ${a} and ${b} is ${c}`)

}
//function call
add()

function addNumbers(num1,num2){
    return num1+num2
}
let result = addNumbers(3,7)
console.log(result)
console.log(addNumbers(3,7))

//arrays
let seasons =["winter","summer","autumn","spring"]
console.log(seasons )

for(let i=0;i<seasons.length;i++){
    console.log(seasons[i])
}

