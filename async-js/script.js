// // function getData(dataId,getNextData){
// //     setTimeout(()=>{
// //         console.log("data",dataId)
// //         if(getNextData){
// //             getNextData()
// //         }
// //     },4000)
// // }
// // console.log("getting data 1....")
// //     getData(1,()=>{
// //         console.log("getting data-2......")
// //         getData(2,()=>{
// //             console.log("getting data-3.........")
// //             getData(3,()=>{
// //                 console.log("getting data-4.......")
// //                 getData(4,()=>{
// //                     console.log("getting data.....")
// //                     getData(5)
// //                 })
// //             })
// //         })
// //     })



// // let promise = new Promise((resolve, reject) => {
// //     setTimeout(()=>{
// //         console.log("i am promise")
// //         resolve("success")
// //        // reject("some network issue occured")
// //     },6000)
// // })



// let promise=getPromise=()=>{
//     return new promise((resolve,reject)=>{
//         console.log("i am a promise")
//         resolve("success")
//     })
// }

// let promise=getPromise();

// promise.then((res)=>{
//     console.log("promised fullfilled",res)
// })

// let URL ="https://jsonplaceholder.typicode.com/users"
// let demo=document.querySelector("#getUser")

// let getUser=async()=>{
//     console.log("getting data...")
//     let response=await getUser(URL)
//     console.log(response)
//     let data=await response.json();
//     demo.innerHTML=data[0].message
// }

// json- javascript object notation


// function getUser(){
//     fetch("https://jsonplaceholder.typicode.com/users")
//     .then(response=> response.json())
//     .then(data => {
//         let list=document.getElementById("userList")
//         list.innerHTML="";
//         data.array.forEach(user => {
//             let li=document.createElement("li")
//             li.textContent = user.name;
//             list.appendChild(li)
//         });
//     })
//     .catch(err => {
//         console.log("error",err)
//     })
// }


function getUser() {

    fetch("https://jsonplaceholder.typicode.com/users")

    .then(response => response.json())

    .then(data => {

        let list = document.getElementById("userList");

        list.innerHTML = "";

        data.forEach(user => {

            let li = document.createElement("li");

            li.textContent = user.name;

            list.appendChild(li);

        });

    })

    .catch(err => {

        console.log("Error:", err);

    });

}