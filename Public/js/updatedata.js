function stdupdate() {

    let alldata = localStorage.getItem("editStudent") || []
    let student = JSON.parse(alldata)

    let formdata = document.getElementById("updateForm")


    formdata.fullname.value = student.fullname
    formdata.email.value = student.email
    formdata.number.value = student.number
    formdata.dob.value = student.dob
    formdata.gender.value = student.gender
    formdata.address.value = student.address
    formdata.course.value = student.course
    formdata.startDate.value = student.startDate
    formdata.endDate.value = student.endDate
    
    


    formdata.addEventListener("submit", () => {
        localStorage.removeItem("editStudent");
    });



}
stdupdate()