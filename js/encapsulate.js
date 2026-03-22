class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }
  getDetails(){
    console.log(`${this.name} of salary ${this.salary}`);
  }
}

let emp=new Employee("Radhe",800000)
emp.getDetails();

// binding the data and method into a single unit like class
//Encapsulation = Bundling business logic (data and methods) inside a class or service.
