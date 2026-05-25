let results = [];

function doLogin(){

  const name = document.getElementById("ln").value;
  const pass = document.getElementById("lp").value;

  if(name === "" || pass === ""){
    alert("Please fill all fields");
    return;
  }

  document.getElementById("login-screen").style.display = "none";

  document.getElementById("app").style.display = "block";
}

function showPage(id){

  document.querySelectorAll(".page").forEach(page=>{
    page.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
}

function addResult(){

  const subject = document.getElementById("subject").value;

  const marks = Number(document.getElementById("marks").value);

  results.push({
    subject,
    marks
  });

  updateTable();

  calculateResult();

  updateChart();
}

function updateTable(){

  let html = "";

  results.forEach(r=>{

    html += `
      <tr>
        <td>${r.subject}</td>
        <td>${r.marks}</td>
      </tr>
    `;
  });

  document.getElementById("resultTable").innerHTML = html;
}

function calculateResult(){

  let total = 0;

  results.forEach(r=>{
    total += r.marks;
  });

  let percentage = total / results.length;

  document.getElementById("percentage").innerText =
    percentage.toFixed(1) + "%";

  let grade = "F";

  if(percentage >= 90){
    grade = "O";
  }
  else if(percentage >= 75){
    grade = "A";
  }
  else if(percentage >= 60){
    grade = "B";
  }
  else if(percentage >= 40){
    grade = "C";
  }

  document.getElementById("grade").innerText = grade;

  generateAnalysis(percentage);
}