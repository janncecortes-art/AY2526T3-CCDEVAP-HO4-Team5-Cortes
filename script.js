// CHART 1: Radar Chart - Office Performance Metrics
const radarCtx = document.getElementById('radarChart').getContext('2d');

new Chart(radarCtx, {
    type: 'radar',
    data: {
        labels: ['Processing Speed', 'Accuracy Rate', 'Turnaround Time', 'Document Volume', 'Compliance Score'],
        datasets: [
            {
                label: 'HR Office',
                data: [4.2, 4.5, 3.8, 4.0, 4.9],
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 2,
                pointBackgroundColor: 'rgba(54, 162, 235, 1)',
                pointBorderColor: '#fff',
                pointRadius: 5,
                pointHoverRadius: 7
            },
            {
                label: 'Finance Office',
                data: [3.5, 4.0, 2.9, 4.5, 4.2],
                backgroundColor: 'rgba(255, 99, 132, 0.2)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 2,
                pointBackgroundColor: 'rgba(255, 99, 132, 1)',
                pointBorderColor: '#fff',
                pointRadius: 5,
                pointHoverRadius: 7
            },
            {
                label: 'IT Office',
                data: [4.8, 4.2, 4.5, 3.2, 4.5],
                backgroundColor: 'rgba(255, 206, 86, 0.2)',
                borderColor: 'rgba(255, 206, 86, 1)',
                borderWidth: 2,
                pointBackgroundColor: 'rgba(255, 206, 86, 1)',
                pointBorderColor: '#fff',
                pointRadius: 5,
                pointHoverRadius: 7
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return `${context.dataset.label}: ${context.raw}/5.0`;
                    }
                }
            },
            legend: {
                position: 'bottom',
                labels: {
                    font: { size: 11 }
                }
            }
        },
        scales: {
            r: {
                beginAtZero: true,
                max: 5,
                ticks: {
                    stepSize: 1,
                    backdropColor: 'transparent'
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.1)'
                }
            }
        }
    }
});

// CHART 2: Polar Area Chart - Document Status by Office
const polarCtx = document.getElementById('polarChart').getContext('2d');

new Chart(polarCtx, {
    type: 'polarArea',
    data: {
        labels: ['HR Office', 'Finance Office', 'IT Office', 'Legal Office', 'Admin Office'],
        datasets: [{
            data: [45, 38, 52, 29, 18],
            backgroundColor: [
                'rgba(54, 162, 235, 0.7)',
                'rgba(255, 99, 132, 0.7)',
                'rgba(255, 206, 86, 0.7)',
                'rgba(75, 192, 192, 0.7)',
                'rgba(153, 102, 255, 0.7)'
            ],
            borderColor: [
                'rgba(54, 162, 235, 1)',
                'rgba(255, 99, 132, 1)',
                'rgba(255, 206, 86, 1)',
                'rgba(75, 192, 192, 1)',
                'rgba(153, 102, 255, 1)'
            ],
            borderWidth: 2,
            hoverOffset: 8
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            tooltip: {
                callbacks: {
                    label: function(context) {
                        const label = context.label || '';
                        const value = context.raw || 0;
                        const total = context.dataset.data.reduce((a, b) => a + b, 0);
                        const percentage = ((value / total) * 100).toFixed(1);
                        return `${label}: ${value} documents (${percentage}%)`;
                    }
                }
            },
            legend: {
                position: 'bottom',
                labels: {
                    font: { size: 10 },
                    boxWidth: 12
                }
            }
        },
        scales: {
            r: {
                ticks: {
                    display: false
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            }
        }
    }
});

// CHART 3: Stacked Bar Chart - Monthly Document Submissions by Type
const stackedBarCtx = document.getElementById('stackedBarChart').getContext('2d');

new Chart(stackedBarCtx, {
    type: 'bar',
    data: {
        labels: ['January', 'February', 'March', 'April', 'May', 'June'],
        datasets: [
            {
                label: 'Letter',
                data: [12, 15, 10, 18, 14, 20],
                backgroundColor: 'rgba(54, 162, 235, 0.8)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1,
                stack: 'stack0'
            },
            {
                label: 'Memo',
                data: [8, 10, 7, 12, 9, 11],
                backgroundColor: 'rgba(255, 99, 132, 0.8)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 1,
                stack: 'stack0'
            },
            {
                label: 'Request',
                data: [15, 18, 20, 22, 25, 28],
                backgroundColor: 'rgba(255, 206, 86, 0.8)',
                borderColor: 'rgba(255, 206, 86, 1)',
                borderWidth: 1,
                stack: 'stack0'
            },
            {
                label: 'Report',
                data: [5, 6, 4, 7, 8, 6],
                backgroundColor: 'rgba(75, 192, 192, 0.8)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
                stack: 'stack0'
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        interaction: {
            mode: 'index',
            intersect: false
        },
        plugins: {
            tooltip: {
                callbacks: {
                    footer: function(tooltipItems) {
                        let sum = 0;
                        tooltipItems.forEach(function(tooltipItem) {
                            sum += tooltipItem.parsed.y;
                        });
                        return `Total: ${sum} documents`;
                    }
                }
            },
            legend: {
                position: 'bottom',
                labels: {
                    font: { size: 11 },
                    boxWidth: 12
                }
            }
        },
        scales: {
            x: {
                stacked: true,
                title: {
                    display: true,
                    text: 'Month',
                    font: { weight: 'bold', size: 12 }
                },
                ticks: {
                    rotation: 0,
                    autoSkip: true
                }
            },
            y: {
                stacked: true,
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Number of Documents',
                    font: { weight: 'bold', size: 12 }
                },
                ticks: {
                    stepSize: 10
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            }
        }
    }
});