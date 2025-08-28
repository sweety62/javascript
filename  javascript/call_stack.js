// javascript execution context
//global execution context
//function execution context
//eval execution context
//two phase
//1)memory creation phase
//2)execution phase

// how to execute javascript code

/*let val1 = 10
let val2 = 5``
function addnum(num1,num2){
    let total = num1+num2
    return total
}
let result1 = addnum(val1,val2)
let result2 = addnum(10,2)*/
//step1:global execution ->allocated under(this)
//step2:memory phase
//val1=undefined
//val2=undefined
//addnumber->defination
//result1->undefined
//result2->undefined
//step3:execution phase
//val1->10
//val2->5
//addnum->new variable environment+exection thread

function one(){
consol.log("one")
two()
}
function two (){
    console.log("two")
    three()

}
function three(){
    console.log("three")
}
one()
two()
three()
