let vaqt = document.getElementById('vaqt')



// console.log(date);

// console.log(today);

// console.log(month);

// console.log(year);

// console.log(hours);

// console.log(minut);

// console.log(second);

// let son = 0

function set(){
    let date = new Date()

let today = date.getDate()< 10 ? '0' +  date.getDate() :  date.getDate()

let month = date.getMonth()

let year = date.getFullYear()

let hours = date.getHours()< 10 ? '0' +  date.getHours() :  date.getHours()

let minut = date.getMinutes()< 10 ? '0' +  date.getMinutes() :  date.getMinutes()

let second = date.getSeconds()< 10 ? '0' +  date.getSeconds() :  date.getSeconds()

vaqt.innerHTML = `<h1>${today}.0${month}.${year} </h1>
<h2>${hours}:${minut}:${second} </h2>`

// if(second < 10){
//   vaqt.innerHTML = `<h1>${today}.0${month}.${year} </h1>
// <h2>${hours}:${minut}:0${second} </h2>`
// }else{
//   vaqt.innerHTML = `<h1>${today}.0${month}.${year} </h1>
//   <h2>${hours}:${minut}:${second} </h2>`
// }
}
setInterval(()=>{
  set()
},1000)

let internet = true

internet ? console.log('internet bor') :  console.log("internet yo'q")
// setTimeout(()=>{
//     clearInterval(set)
// },5000)