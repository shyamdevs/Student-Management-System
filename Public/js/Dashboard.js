async function num() {
    let a = await fetch("/studentsdata")
    let b = await a.json()

    let coursedata = await fetch("/coursedata")
    let allcourse = await coursedata.json()

    let allstudentdata = document.getElementById("allstudents")
    allstudentdata.innerHTML=b.length


    let allcoursedata = document.getElementById("allcourses")
    allcoursedata.innerHTML = allcourse.length

    
}
num()