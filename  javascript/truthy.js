

const  userEmail = []

if(userEmail){
    console.log("got user email");
}
else{
    console.log("don't have user email");
}



//falsy value

//false , 0 ,-0,BigInt 0n,"",null,undefined,NaN->( all these value are falsy value)


//truthy value

//"0",'false'," ",[],{},function(){} ->(all these value are truthy value)

//how to check an Array is empty or not
if(userEmail.length===0){
    console.log("Array is empty");
}

//how to check an object is empty or not
const emptyobj = {}
if(Object.keys(emptyobj).length ===0){
    console.log("object is empty");

}

//nullish coalescing operator(??): null undefined

//->it is only for null and undefined


let val1;
//val1 = 5??10
//val1= null??10
//val1 = undefined??15
val1 = null ?? 10 ?? 20


console.log(val1);



//terniary operator:

//condition ? true : false
const iceTeaprice = 100
iceTeaprice <=80?console.log("less than 80"):console.log("more than 80")

