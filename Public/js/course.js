async function allcourse() {
    let a = await fetch("/coursedata")
    let b = await a.json()


 let allcoursename = document.getElementById("coursename")

     b.map((item ) => {

         let option = document.createElement("option")
         option.innerHTML=item.coursename 



           allcoursename.appendChild(option)


     })
}
allcourse()