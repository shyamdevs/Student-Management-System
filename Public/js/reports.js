async function details() {
    let a = await fetch("/coursedata")
    let b = await a.json()

    let studentvalue = await fetch("/studentsdata")
    let allstudentvalue = await studentvalue.json()

    let alldetails = document.getElementById("reports")
    

 let totalvalue = document.getElementById("grandTotal")

    b.map((item, index) => {

        let tablerow = document.createElement("tr")

        let indexnum = document.createElement("td")
        indexnum.innerHTML = index + 1

        let coursecodedata = document.createElement("td")
        coursecodedata.innerHTML = item.coursecode

        let coursenamedata = document.createElement("td")
        coursenamedata.innerHTML = item.coursename


       let actionBox = document.createElement("td");
        actionBox.className = "action-buttons";
        
        
        let edit = document.createElement("button");
        edit.innerHTML = "Edit";
        edit.className = "edit-btn";

        edit.addEventListener("click", () => {
    localStorage.setItem("editCourse", JSON.stringify(item));
window.location.href = "/updatecourse";
    });
   



        let del = document.createElement("button")
        del.innerHTML = "Delete"
        del.addEventListener("click", () => {
  let confirmDelete = confirm("Are you sure you want to delete?");

  if (confirmDelete) {
    window.location.href = `/deletecoursedata?coursecode=${encodeURIComponent(item.coursecode)}`;
  }
});

        del.className = "delete-btn";








        

        let totalStudentsData = document.createElement("td")
        

        let total = allstudentvalue.filter(data => data.course === item.coursename)

        totalStudentsData.innerHTML = total.length

        totalvalue.innerHTML=allstudentvalue.length

        

        tablerow.appendChild(indexnum)
        tablerow.appendChild(coursecodedata)
        tablerow.appendChild(coursenamedata)
        tablerow.appendChild(totalStudentsData)
        tablerow.appendChild(actionBox)

        actionBox.append(edit, del);

        alldetails.appendChild(tablerow)
        
    })

   
}

details()