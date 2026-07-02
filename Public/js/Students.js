async function details() {
    let a = await fetch("/studentsdata")
    let b = await a.json()


    let alldetails = document.getElementById("students")
    b.map((item, index) => {

        let tablerow = document.createElement("tr")

        let indexnum = document.createElement("td")
        indexnum.innerHTML = index + 1

        let name = document.createElement("td")
        name.innerHTML = item.fullname


        let emaildata = document.createElement("td")
        emaildata.innerHTML = item.email


        let coursedata = document.createElement("td")
        coursedata.innerHTML = item.course

        let number = document.createElement("td")
        number.innerHTML = item.number

        let actionBox = document.createElement("td");
        actionBox.className = "action-buttons";
        let edit = document.createElement("button");
        edit.innerHTML = "Edit";
        edit.className = "edit-btn";

        edit.addEventListener("click", () => {
      localStorage.setItem("editStudent", JSON.stringify(item));
      window.location.href = "/updatedata";
    });



        let del = document.createElement("button")
        del.innerHTML = "Delete"
        del.addEventListener("click",()=>{
              let confirmDelete = confirm("Are you sure you want to delete?")
            if (confirmDelete) {
                window.location.href = `/deletedata?email=${encodeURIComponent(item.email)}`

                window.location.reload()
               }
            })
        

        del.className = "delete-btn";







        tablerow.appendChild(indexnum)
        tablerow.appendChild(name)
        tablerow.appendChild(emaildata)
        tablerow.appendChild(coursedata)
        tablerow.appendChild(number)
        tablerow.appendChild(actionBox)

        actionBox.append(edit, del);




        alldetails.appendChild(tablerow)



    })
}






details()