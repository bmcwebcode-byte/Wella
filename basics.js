console.log("Hello!");
//var is function scoped varaiable
//can excute outside the block and inside the function declaration.
for(var i=0;i<3;i++){}
    console.log(i);

//let and const are block scoped variable
//can access only within the block and output becomes undefined.
// for(let j=0;j<3;j++){}
//     console.log(j);

    console.log("datatypeR");
    let datatypeOutput=document.getElementById("datatypeR");
//data types
//it defines the type of data 
let name="ram";//string
let age=20;//number
let gender="male";//boolean
let x;//undefined
let y=4567890987654334;//BigInt
//object dataype 
//primitive values for complex
//  declared by using the '{}' and we can provide n no of properities
let person={"name":"rom","age":20};

//Array datatype
//primitive values for complex
//declared with square braces instead of giving individual values we can use the array
let fruits =["Apple","Mango","grapes"];

datatypeOutput.innerHTML=`Name:${name}<br>
                           age:${age}<br>
                            Gender:${gender}<br>
                            undefined :${x}<br>
                            BigInt:${y}<br>
                            person:${person}<br>
                            fruits:${person}`;

  //function declaration 
  function  displaymsg()
  {
    document.getElementById("showmsgbtn").innerHTML="<p>Hello the function button get exceuted.</p>"
  }      
  
  //function with parameter
  function addNumbers(a,b){
    let sum=a+b;
    document.getElementById("addnum").innerHTML="Sum :"+sum;
  }
  addNumbers(29,2);
                            
//  function with returntype
function multiply(x,y)
{
    return x*y;
}
function returntype(){
    let result=multiply(6,4);
    document.getElementById("returntype").innerHTML=result;
}
//arrrow function
const greet =()=>{
    console.log("Hello from arrow function");
}


//callback function
function showMessages(){
    alert("Button clicked");
}
document.getElementById("btn").addEventListener("click",showMessages);

//Toggle
function active()
{
    document.getElementById("text").classList.toggle("active");
}
//this keyword

 document.getElementById("keythis").addEventListener("click",
    function()
 {
    this.innerHTML="clicked";

 });

  
    //map method 
    // each arrray item undergoes function and returns the same length array by performing operations on the array item
    let numbers=[1,2,3,4];
    let doubledNum=numbers.map(function(num)
    {
        return num*2;
    });
    console.log(doubledNum);

   //map ex-2
    let nums=[21,34,5,2,54,23];
    let result=nums.map(n =>n+10);

    console.log(result);
    document.getElementById("map").innerHTML=result;

    //converting num to string
    let numS=[1,2,3];
    let numStringR=numS.map(num=>"Number: "+num);

    console.log(numStringR);

    //flatMap()
    let arr=[1,2,3];
    let result1=arr.flatMap(num=>[num,num*5]);

    console.log(result1);

    //Closure
    //function inside another function({
    // ({.the inner function remembers the variable from the outer function.})
    // inner remembers var even after the outer function finishes its execution.})
    
    // function outer( )
    // {
    //     let count=0;
    //     function inner()
    //     {
    //         count++;
    //         console.log(count);//1

    //     }
    //     return inner;
    // }
    
    function createCart()
    {
        let itemCount=0;

        return{
            additem:function(){
                itemCount++;
                console.log("Items in cart :"+itemCount);
            },
            getCount:function(){
                return itemCount;
            }
            };
        }
    let cart=createCart();

    cart.additem();
    cart.additem();

    console.log(cart.getCount());

    //button Closure
    function createCounter()
    {
    let count=0;
      return function()
      {
        count++;
        console.log("Clicked",count);
      };    
    }   
    let counter=createCounter();
    document.getElementById("Closure").addEventListener("click",counter);

    function test(){
        let msg="hello Closure";
        setTimeout(function() {
        console.log(msg);
    }, 3000);
}
    test();

    for(let k=0;k<=10;k++)
    {
        setTimeout(function(){
            console.log(k);
        },1000);
    }

    //to stop the function until time runs
    console.log("start");

    setTimeout(function(){
          console.log("Task done after 2 seconds");
    },2000);
    console.log("End");

    //Promise object
    let myPromise =new Promise(function(resolve,reject){
        let success=true;

        if(success)
        {
            resolve("Task completed");
        }
        else{
            reject("Task failed");
        }
    });
    // myPromise
    //     .then(result => console.log(result));
    //     .catch(result => console.log(result));

        //api fetching will be done by using fetch("api_url"):Promise<Response>
//After fetching,that promise object which contains Response object can be handled by using
//then() and catch() or async and await keywords.
 fetch('https://jsonplaceholder.typicode.com/users')
 .then(response => response.json())
 .then(data =>console.log(data))
 .catch(error =>console.log(error));

 //Display data in UI
 fetch('https://jsonplaceholder.typicode.com/users')
 .then(response=>response.json())
 .then(users=>{
    let output="";

    users.forEach(user=>{
        output+=`<p>${user.name}${user.address}</p>`;
    });
    document.getElementById("data").innerHTML=output;
 });


const div = document.getElementById("myDiv");
div.addEventListener("contextmenu", (e) => {e.preventDefault()});

function myFunction() {
  let text = document.getElementById("myInput").value;
  document.getElementById("demo").innerHTML = "You wrote: " + text;
}
function myfunction1(){
    let x=document.getElementById("fname");
    onkeyup="myfunction1()";
}