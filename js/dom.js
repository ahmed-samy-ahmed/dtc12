
var employees = [ ['ahmed' , 'Mansoura' , '010000000' , 8000] ,
                  ['amr' , 'Cairo' , '011111111' , 10000] , 
                  ['mohamed' , 'Alex' , '012222222' , 7000] , 
                  ['omar' , 'Mansoura' , '013333333' , 8000] 
                ]

// لعرض البيانات الخاصة بالمصفوفة داخل الصفحة 
function view(){
    for(i=0 ; i<employees.length ; i++ ){
        document.getElementById('empData').innerHTML += 
        `
            <tr>
                <td> ${employees[i][0]} </td>
                <td> ${employees[i][1]} </td>
                <td> ${employees[i][2]} </td>
                <td> ${employees[i][3]} </td>
            </tr>
        `
    }
}

view()
 document.getElementById('empData').style.backgroundColor = 'green'

// الدالة الخاصة باضافة بيانات جديدة
function addNew(){
    // افضى البيانات الموجودة داخل الجدول
    document.getElementById('empData').innerHTML =''
    // علشان اجمع البيانات اللى المستخدم كتبها داخل المربعات
    var empName = document.getElementById('empName').value 
    var empAdd = document.getElementById('empAdd').value 
    var empMob = document.getElementById('empMob').value 
    var empSal = document.getElementById('empSal').value 
    // للتأكد من ان المستخدم كتب البيانات كلها
    if(empName=='' || empAdd=='' || empMob=='' || empSal==''){
        alert("Empty Fields")
    }
    else{
        // اجمع البيانات اللى كتبها واعمل بيها مصفوفة صغيرة
    var NewEmp = [empName , empAdd , empMob , empSal]

    // اضيف المصفوفة الصغيرة الى المصفوفة الرئيسية
    employees.push(NewEmp)
    // افضي المربعات بعد الاضافة
    document.getElementById('empName').value =''
    document.getElementById('empAdd').value =''
    document.getElementById('empMob').value =''
    document.getElementById('empSal').value =''
    }

    // اشغل الدالة اللى بتعرض بيانات المصفوفة الرئيسية
    view()
}


setTimeout( function(){
    // alert("Welcome")
    var h = new Date().getHours()
    var m = new Date().getMinutes()
    var s = new Date().getSeconds()

    document.getElementById('time').innerText = h +':'+ m +':'+ s
} , 1000)


function go(){
    window.location.href = 'boot.html'
}


function newItm(){
    // let itm = document.createElement('h1')   // انشاء عنصر h1
    // itm.innerText = "Title"      // الكتابة داخل ال h1
    // document.getElementById('data').append(itm)   // اضافة العنصر كأبن لل data


    var divItm = document.createElement('div')  // انشاء div

    // divItm.innerHTML = "<h1> Welcome Item </h1>"     كتابة كود html داخل ال div مباشرة

    var h1Itm = document.createElement('h1')    // انشاء h1
    h1Itm.innerText = "Welcome Element"       // اضافة نص لتاج ال h1
    divItm.append(h1Itm)                    // اضافة ال h1 داخل ال div


    document.getElementById('data').prepend(divItm)   // لعرض النتيجة على الصفحة
                                                    // استدعاء للمنطقة data  واضافة العناصر داخلها
}



window.onscroll = function(){
    if(document.documentElement.scrollTop >=200){
        document.getElementById('upBtn').style.display = 'inline'

        document.body.style.backgroundColor = 'green'
    }
    else{
        document.getElementById('upBtn').style.display = 'none'
        document.body.style.backgroundColor = 'gray'
    }
}


// اضافة حدث على العنصر 
// document.getElementById('start').onclick = function(){
//     alert("Welcome Event")
// }

// اضافة حدث على العنصر باستخدام addEventListener
document.getElementById('start').addEventListener('click' , function(){
    alert("Welcome Event")
})

