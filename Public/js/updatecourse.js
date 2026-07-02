function updateCourseData() {
  let alldata = localStorage.getItem("editCourse");

  if (!alldata) {
    alert("Please select course first");
    window.location.href = "/reports";
    return;
  }

  let course = JSON.parse(alldata);

  document.getElementById("oldcoursecode").value = course.coursecode;

  document.getElementById("coursecode").value = course.coursecode;
  document.getElementById("coursename").value = course.coursename;
  document.getElementById("duration").value = course.duration;
  document.getElementById("Description").value = course.Description;

  let formdata = document.getElementById("updateCourseForm");

  formdata.addEventListener("submit", () => {
    localStorage.removeItem("editCourse");
  });
}

updateCourseData();