  const ctx = document.getElementById('myChart');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['flash', 'Redbull', 'Gorilla', 'Mojito', 'Pepsi', 'Jaguar'],
      datasets: [{
        label: 'statistics of Drink',
        data: [12, 19, 3, 5, 2, 3],
        borderWidth: 30
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
 