//const  coding = ["js","ruby","java","cpp"]

//const value = coding.forEach(item => {
    //console.log(item);
    //return item;

//})
//console .log(value);  

//1st method
const myNums = [1,2,3,4,5,6,7,8,9,10]
  //const newNums = myNums.filter((num)=>{
    //return num >4
  //})


//2nd method
  const newNums =[]
  myNums.forEach((num) =>{
    if(num>4){
        newNums.push(num)
    }
  })

  console.log(newNums);

  const books =[
    { title:'book one',genre:'friction',publish:1961,

     edition:2004},
     { title:'book two',genre:' non-friction',publish:1992,

        edition:2005},
        { title:'book three',genre:'history',publish:1995,

            edition:2008},

            { title:'book five',genre:' non-friction',publish:1998,

                edition:2009},

                { title:'book six',genre:'history',publish:1966,

                    edition:2001},

                    { title:'book seven',genre:'friction',publish:2009,

                        edition:2002},

                        { title:'book eight',genre:'science',publish:1988,

                            edition:2005},

                            { title:'book nine',genre:'friction',publish:1966,

                                edition:2007},

  ];

  //let userbooks =  books.filter( (bk) => bk.genre ==='history')
  const userbooks1 = books.filter((bk) => ( bk.publish>=1995))
    console.log(userbooks1);
  
                           
   




















  