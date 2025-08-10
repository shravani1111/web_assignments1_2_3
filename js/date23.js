// // backticks
// const Name ="ENUM"
// const age = 20
// const street ="Kandivali"
// console.log(` "This is Double quotes" ${Name} ${age} ${street}`

// )

// const exercise = {
//     exercise:"back",
//     date:"11 feb 2005"
// }
// console.log(`Today's exercise ${exercise.exercise} Assignment on ${exercise.date}`)

// const name = "Method Length"
// name.length = 7
// const arr =["first", "second","third"]
// console.log(arr.length, arr)
// arr.length = 2
// console.log(arr.length, arr)

// console.log(name.length," ",name)

// let Name = "Method Length"
// Name.length = 7
// console.log(Name)
// const arr =["first", "second","third"]
// console.log(arr.length, arr)
// arr.length = 6
// console.log(arr.length, arr)

// let Name = "Method Length"
// // console.log(Name[0])

// const testing = "Method"  //to check the string is present in the previous string
// console.log(Name.includes(testing))

// let Name = "Method Include"
// console.log(Name.startsWith ("Method"))
// console.log(Name.endsWith("M"))

// const Name ="Method Length"
// const testing  = "Method"
// console.log(Name.indexOf("Len"))

// let Name = "Method Include"
// console.log(Name.slice(1, 5))
// console.log(Name.toUpperCase())
// console.log(Name.toLowerCase())
// const Name ="Method Length"
// console.log(Name.replace("M", "S"))
// console.log(Name.replaceAll("e", "S"))

// const arr = [1, 2,"abcd", 3, 4, 5, 6, 7, 8, 9, 11]
// function handler(value, _) {
//     console.log(value, _)
// }
// handler("11", 0)
// arr.map(handler)
// arr.map((value, index) => console.log(value))
// arr.map(
//     function handler(value) {
//         console.log(value)
//     }
// )
// const index = arr.indexOf("8")
// arr.splice(index)
// console.log(arr)
// arr.push(12,32,44,12)
// arr.unshift("10")
// arr.shift()
// console.log(arr)
// function handler(xyz, nonsense) {
//     console.log(xyz, nonsense)
// }
// handler("11", 0)
// arr.map(handler)

// const arr = [1, 2,"abcd", 3, 4, 5, 6, 7, 8, 9, 11]
// function handler(value, _){
//     value = value +"New concat"
//     return value
//     // console.log(value)
// }
// const newarr=arr.map(handler)
//  console.log(newarr)
 
function handler(value, _){
    console.log(value.Name, value.age)
}
const backendData = [
    {
        Name:"Non name",
        age:25
    },
    {
        Name:"non",
        age:100
    }
 ]

 backendData.filter(handler)

// const arr = [1, 2,"abcd", 3, 4, 5, 6, 7, 8, 9, 11]
// function handler(value, _){
//     if (value age > 25)
//         return value
// }






