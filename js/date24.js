const rObj ={
    Name: "Shr",
    Age: 20,
    Location: "Borivali",
    Station: ["BO", "Malad", "St"],
    property:{
         namep:"BO",
         req:"platform"
    }
  
    
}
console.log(rObj.Station[1])

class rClass{
    constructor(Name, Age){
        this.Name =Name
        this.Age=Age
    }

    // Name=this.Name
    // Age=this.Age
    
}

// const nObj =new rClass("Shra",30)
// const nObj2 =new rClass("vani",40)
// console.log(nObj)

// function createPerson(name){
//     const obj ={}
//     obj.firstname = name
//     obj.message()= function(){
//         console.log(this.firstname)
//     }
//     obj.message()
// }
// console.log(createPerson("Shravani"))

// function createPerson(name){
//     this.firstName= name
//     return this.firstName
// }
// const nObj=new createPerson("Shravani")
// console.log(`This is the first name: ${nObj("Shravani")}`)

const obj ={
    station:"Kan",
    StyleLikeConstructor: function (){
        const station = "Borivali"
        console.log(`This is a station ${this.station}`)
        return station

    }
}
console.log(obj.StyleLikeConstructor())

3