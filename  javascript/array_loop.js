//high order array loops
//1  for of

//["","",""]
//[{},{},{}]


const arr = [1,2,3,4,5]

for (const num of arr) {

    //console.log(num);
}

const greetings ="hello world!"
for (const  greet of greetings) {
   // console.log(`each char is ${greet}`)
    
}


//maps-> it is only known for unique value

const map = new Map()
map.set('IN',"India")
map .set('USA',"united states of America")
map.set('fr',"france")
//map.set('IN',"India")

//console.log(map);
for (const [key,value] of map) {
   // console.log(key,':-',value);
    
}


//const myobject = {
    //'game1':'NFS',
    //'game':'spiderman'
//}
//for (const [key,value] of myobject) {
    //console.log(key,':-',value);

    
//}

//for of is not applicable  for object. it is applicable for an array
//for in is applicable  for object


const myobject = {

    js:'javascript',
    cpp:'c++',
    rb:"ruby",
    swift:"swift by apple"

}

for (const key in myobject) {
    //console.log( `${key} shortcut is for ${myobject[key]}`);
    
}

const programming = ["js","rb","py","java","cpp"]


for (const key in programming) {
    //console.log(programming[key]);
    
}


const coding = ["js","ruby","java","python","cpp"]

//coding.forEach( function (item) {
   // console.log(item);
//})
 

//coding.forEach(item => {
    //console.log(item);
//})

//function printMe(item){
    //console.log(item);
//}
//coding.forEach(printMe)

//coding.forEach((item,index,array)=>{


    //console.log(item,index,arr);
//})

const mycoding  = [
    {
        languageName:"javascript",
        languageFileName:"js"

    },

{
    languageName:"java",
    languageFileName:"java"

},
{
    languageName:"python",
    languageFileName:"py"

}
]
mycoding.forEach((item) => {
    console.log(item.languageName);
})





