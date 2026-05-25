function generateAnalysis(percentage){

  let text = "";

  if(percentage >= 75){

    text = `
      Excellent performance.
      Keep maintaining consistency.
    `;
  }

  else if(percentage >= 50){

    text = `
      Good performance.
      Focus more on weak subjects.
    `;
  }

  else{

    text = `
      You need improvement.
      Make a proper study plan.
    `;
  }

  document.getElementById("analysisText").innerHTML = text;
}

function generateAI(){

  let percentage =
    document.getElementById("percentage").innerText;

  document.getElementById("aiText").innerHTML = `
    <div class="card-box">
      <h4>AI Prediction</h4>

      <p>
      Based on your current score ${percentage},
      AI predicts that you can improve your grade
      with consistent practice and revision.
      </p>
    </div>
  `;
}