/* 
 variable ,
 constante , 
 data types ,
 opérateurs ,
 control flow : conditions , loops 
 arrays , object , sets 
 functions / procedures 
 Exception (Try catch finally  )

 Date , Math 


 DOM 



 BOM 






ES6














*/




// let accountName = "SAmir bekkali sjdhsj sjdhshjd sjdhsjdh se" ; // string text 'hello' "hello "  
// console.log(accountName[accountName.length-1])
// let age = 19.5 // Number 
// let isSuccess = false ; 

// let serverAtGomycode = null 



// console.log(typeof typeof(serverAtGomycode));

// console.log(accountName);
// console.log(accountName.split(" ").join(""));






// let Person={
//     name:"Samir",
//     age:20,
//     isDead:false,
//     Sport:()=>{
//         console.log("Football") 
//     }
// }


// Camel case     userName
// Kebab case     front-end-developer //   
// Pascal case.     UserName


// let User= "hello-hello";

// let user= "salim";



// let  x=20
// x=x+2
// console.log(x);




// const  PI=3.1473637389 ;
// PI=3.15



// console.error("hello guys");
// console.warn("hellp guys");
// console.info("hello guys")
// console.log("hello guys ");



// string 
// Numbers  
// Boolean (true , false )
// null 
// undefined  



// let name = "";

// opérateurs :   Arith , Comapraison , Logique 


// + - * / % 


// let num = 1000 ; 

// let numS = 1e3 ;
// console.log(num / num2);

// let test = true ; 
// console.log(10>20)
// < > <= >= == === != 

// console.log(num===numS)



// console.log(hello)
//  && !

// let email = "ali@gomycode.com" 


// console.log(undefined);


// let user = null ;
// let arr = ["omar","test","salim"];
// console.log(arr[3])



// let Text = "hello this is a text ";
// console.log(Text);
// console.log("-".repeat(100))
// Text= Text.replace("hello","Welcome");
// console.log(Text);




// let number = "100";

// console.log((+number).length)


// let age =100
// console.log( age>18 && age<60  )

// let username = "HaMouda";

// username=="hamouda"   logical expression 
// console.log(username.toUpperCase()=="HAMOUDA");

// fals && false = false 

// false && true = false

// false || true =  true
// false || false = false 



// logical operator not and or ()
// let a = 10;
// let b = 4;
// let c = 2;

// let resultat = ((a + b) * c === 28 && a % b > 0) || !(c === 2);

// let text = "Coding";
//  x = 25;
// let y = 4;
// let check = (text.length % y === 2 && (x % y) * 3 < 5) || !(text.length + x !== 31);

// console.log(check)




// condition : 


// if else
// 


// age=18;
// let name="ali"


// condition 
// condition imbriqué
// switch case
// if(name=="Ali"){

//     // if expression true   
// }else if(name=="Aissam"){
//     // if name equals to Aissam 

// }else{
//     // if expression false 
// }



// if (age<=15){
//     console.log("Mineur");
    
// }else if(age>15 && age<=18){
//     console.log("Ma bin u bin");
    
// }else{
//     console.log("Adulte");
    
// }







// let day="1";




// switch(day){
//     case "1": console.log("Lundi");
//     break;
//     case "2" : console.log("Mardi");
//     break; 
//     case "3": console.log("Mercredi");

//     break;
//     default:
//         console.log("Invalid value ")
     


// }









// let age = 15 ;

// let result = "";
// if(age>18){
//     result = "Adult" ;
// }else{
//     result="Mineur " ;
// }
// console.log(result);

// condition?true:false
// let result= age>18?"Adult":age==15?"9aribeti":"Mineur" ;

// console.log(result);





// function CheckAge(age){
//     return age>18?"Adult":"Mineur"
// }



// loops 

// let i=1;

// for
// for(let i =0 ; i<1e3 ;i++){

    
// //    if(i>=266){
// //     break ;
// //    }

  
// if(i==500){
//     continue ;
// }
//     console.log("hello "+ (i));
    
// }


// alert(display message)  confirm (return boolean ) , prompt(return a typed value) 





// let checkAge=prompt("What is your Age ? ");

// if(checkAge>18){
//     alert("Adult");
// }else{
    
//     alert("Mineur ");
// }
// let isUserConnetced = confirm("Are you connected ?")


// alert(isUserConnetced)



// if the condition is true the while should iterate

// while(logical-expression){
   // code 
// }


// let condition=confirm("You want to go forward ?") ; 



// while(condition){
// console.log("Hello "+Math.floor(Math.random()*999999999999999))




// condition=confirm("You want to go forward ?")

// }


// do{

//    code a executer 

// }while(condition)


// do{

// console.log("Hello "+Math.floor(Math.random()*999999999999999))




// condition=confirm("You want to go forward ?")
// }while(condition)



// 1+2+3+4+5+...+10
// let result=0;


// i=0 ; 0<5 ; i=0+1=1


// while

// do while 



// arrays 




// let  myArray = ["ali",2000,12.5,false,null,undefined, 10<12,"karim","samir"] ;




let emails = [
    "ali@example.com",
    "karim@example.com",
    "samir@example.com",
    "sara@example.com",
    "omar@example.com",
    "lina@example.com",
    "youssef@example.com",
    "nour@example.com",
    "adam@example.com",
    "salma@example.com"
];



let newArr=[];

for(let i of emails){
   if(i=="lina@example.com" || i=="youssef@example.com" ){
      continue ;
   }
   // update 
   newArr[newArr.length]=i
}

console.log(newArr)






// console.log(emails)
// console.log("--".repeat(30))
// console.log(emails.filter(el => el != "lina@example.com"     &&  el != "youssef@example.com" ))
// emails[1]="karima@gmail.com";
// console.log(emails)
// console.log(emails.map(el=>"\n We sent the email to the "+el+" address").join(" \n "))



// for(let i=0;i<emails.length;i++){
//    console.log("We sent the email to the "+emails[i]+" address")
// }



// index position 

// console.log("")

// console.log(myArray.length);


// un programme qui écrit sur le console le message suivant :    
//  We sent the email to the omar@gmail.com address
// en se basant sur le nb d'email
// Read      



// console.log(myArray[myArray.length-1])       

















let arr =["samir","halim","karim"];
arr[arr.length]="ali"

arr[arr.length]="aissam"

