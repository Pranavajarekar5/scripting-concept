class Calculator {
    number: number;

    constructor(number: number) {
        this.number = number;
    }

    
    checkNumber(): void {
        if (this.number > 0) {
            console.log(this.number + " is Positive");
        } else if (this.number < 0) {
            console.log(this.number + " is Negative");
        } else {
            console.log(this.number + " is Zero");
        }
    }
}


let num1 = new Calculator(10);
let num2 = new Calculator(-5);
let num3 = new Calculator(0);


num1.checkNumber();
num2.checkNumber();
num3.checkNumber();