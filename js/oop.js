// OOP   Object Oriented Programing

// constructor function

// function newFunc(username , password){
//     this.username = username
//     this.password = password
//     this.show = function(){
//         alert("Welcome " + this.username)
//     }
//     this.view = function(){
//         alert("Your Password: " + this.password)
//     }
// }

// EScript2015
class newFunc{
    constructor(username , password){
        this.username = username
        this.password = password
    }
    show(){
        alert("Hello " + this.username)
    }
    view(){
        alert("Your Password: " + this.password)
    }
}

// var a = new newFunc('ahmed' , '546416465')
// a.show()
// a.view()


// var x = new newFunc('mohamed' , '123456')
// x.show()
// x.view()

// var y = new newFunc('omar' , '987654')
// y.show()
// y.view()


class employees{
    constructor( name , age , email){
        this.name = name 
        this.age = age 
        this.email = email
    }
    dtc(){
        document.writeln("employee Name: " + this.name + " Email Address: " + this.email)
    }
}
var emp1 = new employees('ahmed' , 20 , 'ahmed@gmail.com')
emp1.dtc()
// extends للتوريث
class trainers extends employees{
    constructor( name , age , email , course){
        super(name , age , email)
        this.course = course
    }
    viewCourse(){
        alert("Trainer Name: " + this.name + " Course: " + this.course)
    }
}

var trainer1 = new trainers('mohamed' , 25 , 'mo@gmail.com' , 'Full Stack')
trainer1.dtc()
trainer1.viewCourse()

var emp2 = new employees('ali' , 30 , 'ali@gmail.om')
// emp2.viewCourse()  // مش هتتنفذ لانها مش بتورث من المدربين



// encapsulation  التغليف 
class salary{
    #tax = .15
    constructor(sal ){
        this.sal = sal
    }
    showSal(){

        var netSal = this.sal - (this.sal * this.#tax )
        alert("Your Salary Is: " + netSal)
    }
    showTax(){
        alert(this.#tax)
    }
}

var sal1 = new salary(8000 )

sal1.showSal()
sal1.showTax()
