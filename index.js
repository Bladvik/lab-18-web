/// 1 sav
/*
// function Car(brand, model, year) { 
//     this.brand = brand;
//     this.model = model;
//     this.year = year;
   
// }


// Car.prototype.displayInfo = function() {
//     console.log(this.brand, this.model, this.year);
// };

// Car.prototype.drive = function() {
//     console.log("Рух розпочато");
// };


// let myCar = new Car("Toyota", "Camry", 2020);
// let secondCar = new Car("BMW", "X5", 2022);

// myCar.displayInfo();
// myCar.drive();

// secondCar.displayInfo();
// secondCar.drive();
*/
// 2 sav
/*
class Student {
constructor(name,age,grade){
this.name = name;
this.age = age;
this.grade = grade;
}
study(){
console.log(`Ваше імя ${this.name} вам ${this.age} років , і ваша середьня оцінка ${this.grade} балів`);
}
}

let stud1 = new Student('Max' , 20, 5);
let stud2 = new Student('Miron' ,18 , 4);
let stud3 = new Student('Ilila' , 30, 2);
stud1.study();
*/
/// 3 sav
/*

class Shape {
    constructor(color){
this.color = color;
    }
}

class Rectangle extends Shape{
    constructor(color,width,height){
        super(color);
        this.width = width;
        this.height = height;
    }
    getPlos(){
        return this.width*this.height;
    }
    getPer(){
        return (this.height*2)+(this.width*2);
    }
}

class Circle extends Shape{
constructor(color,radius){
    super(color);
    this.radius = radius;
}

    getPlos(){
        return Math.PI * ((this.radius)*(this.radius));
    }
    getPer(){
        return (2*Math.PI*this.radius);
    }

}

let myRect = new Rectangle('white', 10,5);
let myCircle = new Circle('red', 3);

console.log(`Колір прямокутника ${myRect.color} , його периметр ${myRect.getPer()}, а площа ${myRect.getPlos()}`);
console.log(`Колір кола ${myCircle.color} , його периметр ${myCircle.getPer()} , а площа ${myCircle.getPlos()}`);

*/
// sav 4 

class Button {
    constructor(text, border, color, background){
        this.text = text;
        this.border = border;
        this.color = color;
        this.background = background;
    }

    render(){
        this.btn = document.createElement('button');
        this.btn.textContent = this.text;
        this.btn.style.border = this.border;
        this.btn.style.color = this.color;
        this.btn.style.backgroundColor = this.background;
        
        this.btn.addEventListener('click', () =>{
            console.log(`Кнопка ${this.text} натиснута. Колір кнопки: ${this.background}`);
        });
        
        document.body.append(this.btn);
    }
}

let btn1 = new Button('Click me', '2px solid blue', 'white', 'blue');
let btn2 = new Button('Press here', '2px solid green', 'black', 'lightgreen');
let btn3 = new Button('Click here', 'none', 'black', 'lightskyblue');

btn1.render();
btn2.render();
btn3.render();

class RoundedButton extends Button{
    constructor(text, border, color, background, borderR){
        super(text, border, color, background);
        this.borderR = borderR;
    }

    render(){
        super.render();
        this.btn.style.borderRadius = this.borderR;
        this.dropShadow();
    }

    dropShadow(){
        this.btn.addEventListener('mouseenter', () => {
            this.btn.style.boxShadow = '0px 5px 10px black';
        });
        this.btn.addEventListener('mouseleave', () => {
            this.btn.style.boxShadow = 'none';
        });
    }
}

let btnB1 = new RoundedButton('Rounded_1', '2px solid green', 'black', 'lightgreen', '15px');
let btnB2 = new RoundedButton('Rounded_2', '2px solid orange', 'white', 'orange', '15px');
let btnB3 = new RoundedButton('Rounded_3', 'none', 'black', 'lightcyan', '15px');

btnB1.render();
btnB2.render();
btnB3.render();