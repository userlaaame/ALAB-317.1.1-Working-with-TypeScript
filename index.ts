class NCycle<T> {

  //make = String;
  //model = String;
  //wheels = Number;
  status: "started" | "stopped" = "stopped";

  constructor(

    public make: T | T[],

    public model: T | T[],

    public wheels: number


  ) { }

  start() {
    this.status = "started";
  }
  stop() {
    this.status = "stopped";
  }

  print(zero: number = 0) {
    const isArrayMake = Array(this.make);
    const isArrayModel = Array(this.model);

   // if(isArrayMake || isArrayModel){
    //  console.log("This is a <make> <model> NCycle.")
   // }



  }

}

class Vehicle {

  //make = String;
  //model = String;
  //wheels = Number;
  status: "started" | "stopped" = "stopped";

  constructor(

    public make: string,

    public model: string,

    public wheels: number


  ) { }

  start() {
    this.status = "started";
  }
  stop() {
    this.status = "stopped";
  }
}



class Car extends Vehicle {
  constructor(make: string, model: string,) {
    super(make, model, 4);
  }
}


class MotorCycle extends Vehicle {
  constructor(make: string, model: string,) {
    super(make, model, 2);
  }
}

function printStatus(vehicle: Vehicle) {
  if (vehicle.status === "started") {
    console.log("The vehicle is running.");
  } else {
    console.log("The vehicle is stopped.");
  }
}

const myHarley = new MotorCycle("Harley-Davidson", "Low Rider S");
myHarley.start();
printStatus(myHarley);
console.log(myHarley.make.toUpperCase());

const myBuick = new Car("Buick", "Regal");
myBuick.wheels = myBuick.wheels - 1;
console.log(myBuick.wheels);
console.log(myBuick.model);