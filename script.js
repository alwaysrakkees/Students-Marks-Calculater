const form = document.getElementById("marksForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("studentName").value;

    let gender = document.querySelector(
        'input[name="gender"]:checked'
    );

    let courses = document.querySelectorAll(
        'input[name="course"]:checked'
    );

    let marksInputs = document.querySelectorAll(".marks");

    let grades = document.querySelectorAll(".grade");

    let marks = [];

    for (let input of marksInputs) {

        let value = input.value;

        if (value === "" || Number(value) < 0 ||
            Number(value) > 100) {

            alert("Please enter marks between 0 and 100!");
            input.focus();
            return;
        }

        marks.push(Number(value));
    }

    function getGrade(mark) {

        if (mark >= 80) return "A";
        else if (mark >= 70) return "B";
        else if (mark >= 60) return "C";
        else if (mark >= 50) return "D";
        else return "F";

    }

    marks.forEach(function(mark, index) {

        grades[index].textContent = getGrade(mark);

    });

    let total = 0;

    for (let mark of marks) {
        total += mark;
    }

    let average = total / marks.length;

    document.getElementById("average").textContent =
        average.toFixed(2);

    let selectedCourses = [];

    courses.forEach(function(course) {
        selectedCourses.push(course.value);
    });

    document.getElementById("result").innerHTML = `
        Student Name: ${name}<br>
        Gender: ${gender.value}<br>
        Courses: ${selectedCourses.length > 0
            ? selectedCourses.join(", ")
            : "Not selected"}<br>
        Total Marks: ${total}<br>
        Average: ${average.toFixed(2)}<br>
        Overall Grade: ${getGrade(average)}
    `;

});