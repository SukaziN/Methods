//Functions on a class are called Methods and the keyword "function" is omitted
class Person {
  constructor(name, surname) {
    this.name = name;
    this.surname = surname;
  }
  fullname() {
    console.log(this.name + " " + this.surname); //always remember the "this" keyword with methods
    //console.log(this.name.concat(this.surname)); this would work too but it would output as one long word (can be fixed by adding " " in the concat but this is a tad long and unnecessarily complex)
  } //fullname is a Method
}
let p1 = new Person("Thuli", "Mahlangu");
let p2 = new Person("Lwandile", "Kubheka");
p1.fullname();
p2.fullname();
