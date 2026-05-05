// alert("Welcome")   // رسالة فى نافذة
// document.write("My First Project")   // رسالة داخل محتوى الصفحة
// prompt("What is Your Name?")    // رسالة بها سؤال ومكان للاجابة
// confirm("هل تريد حذف البيانات؟؟")   // رسالة تأكيد واجابتها ب ok او cancel
// console.log("My First Console")  //رسالة داخل ال console  مش على الصفحة

// variables    المتغيرات    var   -    let
// var username = "ahmed"
// var username = "omar"
// username="mohamed"

// let age = 19
// age=21

// alert( "Name: " + username + " Your Age: " + age)

// constants   الثوابت       const

// const pi = 3.14
// // pi=4.156           // error 
// alert(pi)




// array   المصفوفة



var employees = [["ahmed", "mansoura"], ["mohamed", "cairo"], ["amr", "Alex"]]

// alert(employees[2][0])

var personal = ["ahmed", 20, "mansoura", 8000, "01000000"]
var job = ["manager", "Account", "5051544"]

console.log(personal)

//  start index , end index
// console.log(personal.slice(1 , 4))       بتقص جزء من المصفوفة

//  start index , number of items
// console.log(personal.splice(1 , 3))     يتقص جزء من المصفوفة  بتأثر على المصفوفة الرئيسية




console.log("Address: " + personal[2])
console.log("Mobile: " + personal[4])

console.log(personal.length)   //  عدد عناصر المصفوفة  length

// personal.push("321654654646" , "Cairo")    //  اضافة عناصر الى المصفوفة فى اخرها push
// personal.unshift("321654654646" , "Cairo")   // اضافة عناصر الى المصفوفة فى أولها  unshift

// personal.pop()    //  حذف عنصر من المصفوفة من اخرها
// personal.shift()    //  حذف عنصر من المصفوفة من أولها

// delete personal[2]   //  حذف عنصر محدد من المصفوفة

// personal[2] = "Cairo"  // تغيير لقيمة العنصر داخل المصفوفة

// console.log(personal.sort())   // sort   ترتيب ابجدى لعناصرالمصفوفة

// console.log(personal.reverse())   // تعكس ترتيب عناصر المصفوفة


// var alldata = personal.concat(job)  // concat  تربط أو دمج بين المصفوفات


// console.log(alldata)


// console.log(personal)


// branching    التفرع     if   -   switch

// if( الشرط ){
// الكود فى حالة تحقق الشرط    
// }
// else{
// الكود فى حالة عدم تحقق الشرط 
// }


// var deg = 20
// if ( deg>50){
//     alert("نااااجح")
// }
// else{
//     alert("رااااسب")
// }


// >85  exc   ,  >75  v.g  , >65 good  , >50  pass  , <50 failed
// var deg = -6
// if (deg>100){
//     alert("ادخل درجةلا تزيد عن 100")
// }
// else if ( deg>=85){
//     alert("ممتاز")
// }
// else if( deg>=75 ){
//     alert("جيد جدا")
// }
// else if(deg>=65){
//     alert("جيد")
// }
// else if( deg>=50){
//     alert("مقبول")
// }
// else if(deg<0){
//     alert("أدخل درجة لا تقل عن الصفر")
// }
// else if( deg<50){
//     alert("راسب")
// }
// else{
//     alert("من فضلك أدخل درجة صحيحة")
// }



// > 20000   high level   /  >10000 medium level  /   low level



// function login() {
//     var username = document.getElementById("username").value
//     var pass = document.getElementById("password").value

//     if (username == "ahmed" && pass == "123") {
//         // alert("Welcome")
//         window.location.href = "index.html"
//     }
//     else {
//         alert("Error")
//     }
// }


// switch  case

// var level = 2
// switch (level){
//     case 1:
//         alert("HTML")
//         break
//     case 2:
//         alert("CSS")
//         break
//     case 3:
//         alert('JS')
//         break
//     case 4:
//         alert("React js")
//         break
//     default:
//         alert("Invalid Level")
// }



//  var day=''   sat , sun , mon , tue , wed , thu , fri    "Error"



// looping   التكرار     for  -  while  - do while - for each

// for( start ; end ; step){
    // الكود اللى هيتكرر
// }

// for (i=100 ; i>=0 ; i=i-10){      // i=i+1  =   i++    =    i+=1
//     document.write(  "<h1>" + i + "</h1>")
// }


var j = 100
while(j<=20){
    document.write(  "<h1>" + j + "</h1>")
    j++
}
document.writeln("------------------------------------")
// do while   لازم الكود يتنفذ مرة واحدة على الاقل
var a = 100
do{
    document.write(  "<h1>" + a + "</h1>")
    a++
}
while(a<=10)

document.writeln("--------------------------------------------------- <br>")

document.write("<div style='text-align:center'>")
for (a=1 ; a<=10 ; a++){
    for(b=1 ; b<=a ; b++){
        document.write("*")
    }
    document.write("<br>")
}
document.write("</div>")



function viewMsg( data  ){
    alert("Welcome " + data)
}

function calc( num1 , num2 , num3){
    var total = num1 + num2+num3
    alert(total)
}


// calc( 5 , 8 , 2 , 6 , 20)

// calc(9 , 3 , 5 , 6 , 8 , 9 , 12 , 4 , 20)


function show( user , address='Cairo'){
    var x = "My Name IS: " + user + " My Address IS: " + address
    alert(x)
}


// show("ahmed" , "mansoura")

// show("mohamed" , "Aswan")

// show("Omar" )


// function login( user , pass ){
//     if( user == "ahmed" && pass=="123"){
//         alert("Welcome")
//         document.writeln("Welcome")
//     }
//     else{
//         alert("Error")
//     }
// }


// DOM document object model     التعامل مع عناصر الصفحة

// tag name  -   id   -   class name 

// By ID
// alert(document.getElementById('salary'))
// alert(document.getElementById('title'))

// ----------------------------------------------------

// By Class Name
// alert(document.getElementsByClassName('sal')[2])

// ----------------------------------------------------

// By Tag Name
// alert(document.getElementsByTagName('h1')[0])

// ----------------------------------------------------

// alert(document.querySelector('.sal'))      // class name 
// alert(document.querySelectorAll('.sal')[1])

// ----------------------------------------------------

// document.querySelector('h1')    // tag name 
// document.querySelectorAll('h1')[1]

// ----------------------------------------------------

// document.querySelector('#salary')    // id 
// document.querySelectorAll('#salary')



function TypeNew(){
    document.getElementById('new').innerText = "My New Title"
    document.getElementById('new').textContent = "My New Title"

    document.getElementById('new').innerHTML = "<h1>My New Title</h1>"

    document.getElementById('salary').value = 90000
}


function login(){
    var username = document.getElementById('username').value
    var password = document.getElementById('password').value 

    if(username=="ahmed" && password=="123"){
        window.location.href = 'home.html'
    }
    else{
        document.getElementById('err').innerText = "Invalid Username Or Password"
        // document.getElementById('username').value  = "Invalid Username Or Password"
    }

}


function addClass(){
    // document.getElementById('w').className = 'itm'

    // document.getElementById('w').classList.add('new')

    // document.getElementById('w').classList.remove('mansoura')

    document.getElementById('w').classList.toggle('mansoura')

}


function adding(){
    // document.getElementById('aaaa').className = "ahmed"    // بيبدل كل اسماء الكلاس وبيحط دى مكانها

    document.getElementById('aaaa').classList.add('ahmed')    // اضافة كلاس على القائمة

    document.getElementById('aaaa').classList.remove('bbb')   // بتحذ كلاس من القائمة

    document.getElementById('aaaa').classList.toggle('cccc')  // بتبدل الكلاس لو موجودة بيحذفها ولو مش موجودة بيضيفها

    document.getElementById('w').className = 'aaaaaaaaaaa'
    
    document.body.classList.toggle('change')



}


function chngThm(){
    // document.getElementById('aaaa').style.backgroundColor = 'green'
    // document.getElementById('aaaa').style.color = 'yellow'
    // document.getElementById('aaaa').style.fontSize = '80px'
    document.getElementById('aaaa').style.cssText = 'color:blue ; background-color:pink ; font-size:70px'
    document.body.style.backgroundColor = 'gray'
    // document.body.style.color = 'red'
}



function chooseitm(){
    var itms = document.getElementById('listitm').value
    switch(itms){
        case 'HTML':
            document.getElementById('showLevel').innerText = itms + " Level 1 "
            break
        case 'CSS':
            document.getElementById('showLevel').innerText = itms + " Level 2 "
            break
        default:
            document.getElementById('showLevel').innerText = itms + " Level 3 "
    }
}


// function changeBlue(){
//     document.body.style.backgroundColor = 'blue'
//     document.body.style.color = 'white'
// }

// function changeGreen(){
//     document.body.style.backgroundColor = 'green'
//     document.body.style.color = 'yellow'
// }
// function changeRed(){
//     document.body.style.backgroundColor = 'red'
//     document.body.style.color='blue'
// }


function changeTheme( bg , col ){
    document.body.style.backgroundColor = bg   //'green , blue , red
    document.body.style.color= col    //  yellow  , white  , white
}

function show(){
    document.getElementById('salary').style.backgroundColor = 'pink'
}
function leave(){
    document.getElementById('salary').style.backgroundColor = 'white'
}


function showTxt(){
    // var txt = document.getElementById('title').innerText
    // alert(txt)
document.getElementById('title').style.backgroundColor = 'red'
}

function msleave(){
    document.getElementById('title').style.backgroundColor = 'transparent'
}

// منع حروف محددة من الكتابة
function exception(event){
    if(event.key === "a" || event.key ==="A" || event.key ==="b"){
        event.preventDefault();
        alert(event.key + " Not Allowed")
    }
}
//  التأكد من عدد حروف كلمة المرور 
function confirmPass(){
    var pass = document.getElementById('pass').value.length 
    if(pass<8){
        document.getElementById('msgPass').innerText = "Weak Password"
        document.getElementById('msgPass').style.color = 'red'
    }
    else{
        document.getElementById('msgPass').innerText = "Strong Password"
        document.getElementById('msgPass').style.color = 'green'
    }
}


