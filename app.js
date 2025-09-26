
// var a = 10 +prompt("write your number")

// if(a%2==0){

//     document.writeln("Number is even")
// }

// else{

//     document.writeln("Number is odd")
// }

// var amount = +prompt("write your amount");
// document.writeln("Total amount is = " , amount)

// let fivethousand=amount/5000;
// document.writeln(" <br> fivethousand notes ",  parseInt (fivethousand))

// var leftamount1 =amount%5000;
// // document.writeln("<br> remainig thousand notes",parseInt(ft))

// var th = leftamount1/1000;
// document.writeln("<br> thousand notes are = " , parseInt (th)) //ok

// var leftamount2 = leftamount1%1000;

// var fh = leftamount2/500;
// document.writeln(" <br> 5 hundred notes are =" , parseInt (fh))

// var leftamount3 = leftamount2%500;

// var h = leftamount3/100;
// document.writeln("<br> hundred notes are =" , parseInt (h) )

// var leftamount4 = leftamount3%100

// var numb1 = +prompt("enter number 1 ")
// var numb2 = +prompt ("enter number 2")
// var numb3 = +prompt ("enter number 3")


// if(isNaN(numb1)    || (numb2)  || isNaN(numb3)       ){

//     alert("Number dal bhai")
// }

// else if(numb1>numb2  && numb1>numb3){

//     document.writeln("Numb1 is greater than Numb2 and Numb3")

// } 


// else if (numb1<numb2  && numb3<numb2){
//     document.writeln("Numb2 is greater than Numb1 and Numb3")
// }

// else {
//     document.writeln("Numb3 is greater than Numb1 and Numb2")
// }



// var math = +prompt("Enter your Math Marks")

// if (isNaN(math)){
//     alert("Number dal bhai")
//         //     math= +prompt("Enter your Math Marks")
// }
// var Eng = +prompt("Enter your English Marks")
// if (isNaN(Eng)){
//     alert("Number dal bhai")
// }
// var Urdu = +prompt("Enter your Urdu  Marks")
// if (isNaN(Urdu)){
//     alert("Number dal bhai")
// }
// var obt = prompt("write ok if you want to see obtained marks")


// if(isNaN(math) || isNaN(Eng) || isNaN(Urdu))
// {
//     alert("please enter Numbers")
// }

// else if (math>100  ||  Eng>100  || Urdu>100 ){

//     alert("Please valid Correct marks")
// }

// else if(obt == "ok"){

//     document.writeln("obtained marks = " + (math+Eng+Urdu))
// }



var uname = prompt("Enter your name ")

if (!isNaN(uname)){

    alert(" Enter your name ")
}
else if (uname==""){

        alert(" Enter your name ")
}
else {

    var roll = +prompt("Enter your roll number")}

    
     if (isNaN(roll)){
        
        alert("Enter a valid Roll number")
    }
    else  if (roll==""){
        alert("Enter your roll number ")
    }
   
    
    else {
        var clas = +prompt(" Enter your class")
    }
    if(isNaN(clas)){
        alert("Enter a valid class")
    }
    else if (clas==""){
        alert("Enter your class")
    }
    else if (clas>=1  &&  clas<=8){

        alert("You are not eligible to access this website")
    }

    else if (clas>12){

        alert("Make your own website")
    }
    else{
        var eMarks= +prompt("Write your English Marks")
    }

    if(isNaN(eMarks)){
        alert("Write Valid Marks ")
    }
    else if (eMarks==""){

        alert("Write Marks")
    }
    else if (eMarks<0  || eMarks>100  ){

        alert("Write Valid Marks")
    }
    else{
  
  var Umarks = +prompt("Write your Urdu Marks")
        
    }

    if (isNaN(Umarks)){

        alert("Write valid Marks")
    }

    else if (Umarks==""){

        alert("Write Marks")
    }

    else if (Umarks<0 || Umarks>100){

        alert("Write Valid Marks")
    }
    else {

        var Mmarks = +prompt("Write your Math Marks")
    }

    if (isNaN(Mmarks)){

        alert("write valid marks")
    }
    else if (Mmarks==""){

        alert("Write Marks")
    }
    else if (Mmarks<0 || Mmarks>100){

        alert("Write Valid Marks")
    }
    else{
        var Omarks = (Umarks+Mmarks+eMarks)
var percent = (Omarks/300)*100
 var grade;
        if (percent>=90) grade="A+";
        else if (percent>=80) grade="A";
        else if (percent>=70) grade="B";
        else if (percent>=60) grade="C";
        else if (percent>=50) grade="D";
        else  grade="F";





    document.writeln("Name = " , uname )
    document.writeln(" <br>Rollnumber=" , roll )
    document.writeln(" <br>Class=" , clas )
    document.writeln(" <br>English Marks=" , eMarks )
    document.writeln(" <br>Math Marks=" , Mmarks )
    document.writeln(" <br>Urdu Marks=" , Umarks )
    document.writeln(" <br>Obtained Marks=" , Omarks )
    document.writeln(" <br>Percentage=" , (parseInt(percent)) + "%"  )
    document.writeln(" <br>Grade =" , grade   )

    }


