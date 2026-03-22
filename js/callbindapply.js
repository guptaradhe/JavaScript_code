function greed(country,city) {
    console.log(country,city,this.name);
    
}

let person={
    name:"Radhe"
}

greed.call(person,"India","Sidd")
console.log("--------------------------------------------");

greed.apply(person,["India","Sidd"])
console.log("--------------------------------------------");

let data=greed.bind(person,"India","Sidd")
data()
