let chart;

function updateChart(){

  const ctx = document
    .getElementById("subjectChart");

  if(chart){
    chart.destroy();
  }

  chart = new Chart(ctx, {

    type:'bar',

    data:{

      labels: results.map(r=>r.subject),

      datasets:[{
        label:'Marks',
        data: results.map(r=>r.marks)
      }]
    }
  });
}