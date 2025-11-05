// Admin Dashboard JavaScript

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    generateSampleData();
    loadQuestions();
    loadResults();
    loadStudents();
});

// Load questions
function loadQuestions() {
    const questions = JSON.parse(localStorage.getItem('examQuestions') || '[]');
    const questionsList = document.getElementById('questions-list');

    if (questions.length === 0) {
        questionsList.innerHTML = '<p>No questions available. Add some questions to get started.</p>';
        return;
    }

    questionsList.innerHTML = questions.map((q, index) => `
        <div class="question-item">
            <h4>Question ${index + 1}: ${q.question}</h4>
            <p><strong>Options:</strong></p>
            <ul>
                ${q.options.map((opt, i) => `<li>${String.fromCharCode(97 + i)}) ${opt}</li>`).join('')}
            </ul>
            <p><strong>Correct Answer:</strong> ${String.fromCharCode(97 + q.correctAnswer)}</p>
            <button class="btn btn-secondary" onclick="editQuestion(${index})">Edit</button>
            <button class="btn btn-secondary" onclick="deleteQuestion(${index})">Delete</button>
        </div>
    `).join('');
}

// Load results
function loadResults() {
    const results = JSON.parse(localStorage.getItem('allResults') || '[]');
    const resultsList = document.getElementById('results-list');

    if (results.length === 0) {
        resultsList.innerHTML = '<p>No results available yet.</p>';
        return;
    }

    resultsList.innerHTML = results.map(result => `
        <div class="result-item" data-passed="${result.passed}">
            <h4>Student: ${result.studentName} (${result.studentId})</h4>
            <p>Exam Date: ${new Date(result.date).toLocaleDateString()}</p>
            <p class="score">Score: ${result.score}/${result.total} (${result.percentage}%)</p>
            <p>Status: <span class="status">${result.passed ? 'Passed' : 'Failed'}</span></p>
        </div>
    `).join('');
}

// Load students
function loadStudents() {
    const students = JSON.parse(localStorage.getItem('students') || '[]');
    const studentsList = document.getElementById('students-list');

    if (students.length === 0) {
        studentsList.innerHTML = '<p>No students registered yet.</p>';
        return;
    }

    studentsList.innerHTML = students.map(student => `
        <div class="student-item">
            <h4>${student.name}</h4>
            <p>Email: ${student.email}</p>
            <p>Student ID: ${student.id}</p>
            <button class="btn btn-secondary" onclick="editStudent('${student.id}')">Edit</button>
            <button class="btn btn-secondary" onclick="deleteStudent('${student.id}')">Delete</button>
        </div>
    `).join('');
}

// Show questions section
function showQuestions() {
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('questions-section').style.display = 'block';
}

// Hide questions section
function hideQuestions() {
    document.getElementById('questions-section').style.display = 'none';
    document.getElementById('dashboard').style.display = 'block';
}

// Show results section
function showResults() {
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('results-section').style.display = 'block';
    loadResults(); // Load and display the results
}

// Hide results section
function hideResults() {
    document.getElementById('results-section').style.display = 'none';
    document.getElementById('dashboard').style.display = 'block';
}

// Show students section
function showStudents() {
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('students-section').style.display = 'block';
}

// Hide students section
function hideStudents() {
    document.getElementById('students-section').style.display = 'none';
    document.getElementById('dashboard').style.display = 'block';
}

// Show analytics section
function showAnalytics() {
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('analytics-section').style.display = 'block';
    loadAnalytics();
}

// Hide analytics section
function hideAnalytics() {
    document.getElementById('analytics-section').style.display = 'none';
    document.getElementById('dashboard').style.display = 'block';
}

// Show reports section
function showReports() {
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('reports-section').style.display = 'block';
}

// Hide reports section
function hideReports() {
    document.getElementById('reports-section').style.display = 'none';
    document.getElementById('dashboard').style.display = 'block';
}

// Load analytics data and create charts
function loadAnalytics() {
    const results = JSON.parse(localStorage.getItem('allResults') || '[]');

    if (results.length === 0) {
        document.getElementById('analytics-section').innerHTML = `
            <div class="container">
                <h2>Analytics Dashboard</h2>
                <p>No data available for analytics. Results will appear here once students complete exams.</p>
                <button class="btn btn-secondary" onclick="hideAnalytics()">Back to Dashboard</button>
            </div>
        `;
        return;
    }

    // Generate sample data for charts
    const performanceData = generatePerformanceData(results);
    const gradeData = generateGradeData(results);
    const subjectData = generateSubjectData(results);
    const trendData = generateTrendData(results);

    // Create charts using Chart.js (assuming it's included)
    createPerformanceChart(performanceData);
    createGradeChart(gradeData);
    createSubjectChart(subjectData);
    createTrendChart(trendData);
}

// Generate performance data
function generatePerformanceData(results) {
    const scores = results.map(r => r.percentage);
    return {
        labels: results.map((_, i) => `Student ${i + 1}`),
        datasets: [{
            label: 'Performance (%)',
            data: scores,
            backgroundColor: 'rgba(0, 123, 255, 0.6)',
            borderColor: 'rgba(0, 123, 255, 1)',
            borderWidth: 1
        }]
    };
}

// Generate grade distribution data
function generateGradeData(results) {
    const grades = { 'A': 0, 'B': 0, 'C': 0, 'D': 0, 'F': 0 };
    results.forEach(result => {
        if (result.percentage >= 90) grades.A++;
        else if (result.percentage >= 80) grades.B++;
        else if (result.percentage >= 70) grades.C++;
        else if (result.percentage >= 60) grades.D++;
        else grades.F++;
    });

    return {
        labels: Object.keys(grades),
        datasets: [{
            label: 'Grade Distribution',
            data: Object.values(grades),
            backgroundColor: [
                'rgba(40, 167, 69, 0.6)',
                'rgba(23, 162, 184, 0.6)',
                'rgba(255, 193, 7, 0.6)',
                'rgba(255, 87, 34, 0.6)',
                'rgba(220, 53, 69, 0.6)'
            ],
            borderWidth: 1
        }]
    };
}

// Generate subject-wise performance data
function generateSubjectData(results) {
    // Sample subjects - in real app, this would come from actual subject data
    const subjects = ['Mathematics', 'Science', 'English', 'History'];
    const subjectScores = subjects.map(() => Math.floor(Math.random() * 40) + 60); // Random scores 60-100

    return {
        labels: subjects,
        datasets: [{
            label: 'Average Score (%)',
            data: subjectScores,
            backgroundColor: 'rgba(153, 102, 255, 0.6)',
            borderColor: 'rgba(153, 102, 255, 1)',
            borderWidth: 1
        }]
    };
}

// Generate trend data
function generateTrendData(results) {
    // Group results by date and calculate average
    const dateGroups = {};
    results.forEach(result => {
        const date = new Date(result.date).toDateString();
        if (!dateGroups[date]) dateGroups[date] = [];
        dateGroups[date].push(result.percentage);
    });

    const dates = Object.keys(dateGroups).sort();
    const averages = dates.map(date => {
        const scores = dateGroups[date];
        return scores.reduce((a, b) => a + b, 0) / scores.length;
    });

    return {
        labels: dates,
        datasets: [{
            label: 'Average Performance Trend',
            data: averages,
            borderColor: 'rgba(75, 192, 192, 1)',
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            tension: 0.1
        }]
    };
}

// Create performance chart
function createPerformanceChart(data) {
    const ctx = document.getElementById('performanceChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: data,
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}

// Create grade chart
function createGradeChart(data) {
    const ctx = document.getElementById('gradeChart').getContext('2d');
    new Chart(ctx, {
        type: 'pie',
        data: data,
        options: {
            responsive: true
        }
    });
}

// Create subject chart
function createSubjectChart(data) {
    const ctx = document.getElementById('subjectChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: data,
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}

// Create trend chart
function createTrendChart(data) {
    const ctx = document.getElementById('trendChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: data,
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}

// Report generation functions
function generateClassReport() {
    const results = JSON.parse(localStorage.getItem('allResults') || '[]');
    if (results.length === 0) {
        alert('No data available for class report.');
        return;
    }

    const totalStudents = results.length;
    const averageScore = results.reduce((sum, r) => sum + r.percentage, 0) / totalStudents;
    const passedCount = results.filter(r => r.passed).length;
    const passRate = (passedCount / totalStudents * 100).toFixed(1);

    const report = `
Class Performance Report
========================
Total Students: ${totalStudents}
Average Score: ${averageScore.toFixed(1)}%
Pass Rate: ${passRate}%
Passed Students: ${passedCount}
Failed Students: ${totalStudents - passedCount}

Generated on: ${new Date().toLocaleDateString()}
    `;

    downloadReport('class_report.txt', report);
}

function generateStudentReport() {
    const studentId = prompt('Enter Student ID:');
    if (!studentId) return;

    const results = JSON.parse(localStorage.getItem('allResults') || '[]');
    const studentResults = results.filter(r => r.studentId === studentId);

    if (studentResults.length === 0) {
        alert('No results found for this student.');
        return;
    }

    const student = studentResults[0];
    const report = `
Student Performance Report
==========================
Student Name: ${student.studentName}
Student ID: ${student.studentId}
Total Exams Taken: ${studentResults.length}

Exam Results:
${studentResults.map((r, i) => `
Exam ${i + 1}:
Date: ${new Date(r.date).toLocaleDateString()}
Score: ${r.score}/${r.total} (${r.percentage}%)
Status: ${r.passed ? 'Passed' : 'Failed'}
`).join('')}

Overall Average: ${(studentResults.reduce((sum, r) => sum + r.percentage, 0) / studentResults.length).toFixed(1)}%

Generated on: ${new Date().toLocaleDateString()}
    `;

    downloadReport(`student_report_${studentId}.txt`, report);
}

function generateSubjectReport() {
    alert('Subject report functionality coming soon!');
}

function generateCustomReport() {
    alert('Custom report functionality coming soon!');
}

// Download report as text file
function downloadReport(filename, content) {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}

// Add new question
function addQuestion() {
    const question = prompt('Enter the question:');
    if (!question) return;

    const options = [];
    for (let i = 0; i < 4; i++) {
        const option = prompt(`Enter option ${String.fromCharCode(97 + i)}:`);
        if (option) options.push(option);
    }

    const correctAnswer = parseInt(prompt('Enter the correct answer (0-3):'));
    if (isNaN(correctAnswer) || correctAnswer < 0 || correctAnswer > 3) {
        alert('Invalid correct answer. Please enter 0-3.');
        return;
    }

    const questions = JSON.parse(localStorage.getItem('examQuestions') || '[]');
    questions.push({ question, options, correctAnswer });
    localStorage.setItem('examQuestions', JSON.stringify(questions));

    loadQuestions();
    alert('Question added successfully!');
}

// Edit question
function editQuestion(index) {
    const questions = JSON.parse(localStorage.getItem('examQuestions') || '[]');
    const q = questions[index];

    const newQuestion = prompt('Edit question:', q.question);
    if (!newQuestion) return;

    const newOptions = [...q.options];
    for (let i = 0; i < 4; i++) {
        const newOption = prompt(`Edit option ${String.fromCharCode(97 + i)}:`, q.options[i]);
        if (newOption) newOptions[i] = newOption;
    }

    const newCorrectAnswer = parseInt(prompt('Edit correct answer (0-3):', q.correctAnswer));
    if (isNaN(newCorrectAnswer) || newCorrectAnswer < 0 || newCorrectAnswer > 3) {
        alert('Invalid correct answer. Please enter 0-3.');
        return;
    }

    questions[index] = { question: newQuestion, options: newOptions, correctAnswer: newCorrectAnswer };
    localStorage.setItem('examQuestions', JSON.stringify(questions));

    loadQuestions();
    alert('Question updated successfully!');
}

// Delete question
function deleteQuestion(index) {
    if (confirm('Are you sure you want to delete this question?')) {
        const questions = JSON.parse(localStorage.getItem('examQuestions') || '[]');
        questions.splice(index, 1);
        localStorage.setItem('examQuestions', JSON.stringify(questions));
        loadQuestions();
    }
}

// Edit student
function editStudent(studentId) {
    alert('Edit student functionality coming soon!');
}

// Delete student
function deleteStudent(studentId) {
    if (confirm('Are you sure you want to delete this student?')) {
        const students = JSON.parse(localStorage.getItem('students') || '[]');
        const filteredStudents = students.filter(s => s.id !== studentId);
        localStorage.setItem('students', JSON.stringify(filteredStudents));
        loadStudents();
    }
}

// Generate sample data for demonstration
function generateSampleData() {
    // Sample students
    const sampleStudents = [
        { id: 'STU001', name: 'John Doe', email: 'john.doe@email.com' },
        { id: 'STU002', name: 'Jane Smith', email: 'jane.smith@email.com' },
        { id: 'STU003', name: 'Bob Johnson', email: 'bob.johnson@email.com' },
        { id: 'STU004', name: 'Alice Brown', email: 'alice.brown@email.com' },
        { id: 'STU005', name: 'Charlie Wilson', email: 'charlie.wilson@email.com' },
        { id: 'STU006', name: 'Diana Davis', email: 'diana.davis@email.com' },
        { id: 'STU007', name: 'Edward Miller', email: 'edward.miller@email.com' },
        { id: 'STU008', name: 'Fiona Garcia', email: 'fiona.garcia@email.com' },
        { id: 'STU009', name: 'George Lee', email: 'george.lee@email.com' },
        { id: 'STU010', name: 'Helen Taylor', email: 'helen.taylor@email.com' }
    ];

    // Sample exam results
    const sampleResults = [
        { studentId: 'STU001', studentName: 'John Doe', score: 4, total: 5, percentage: 80, passed: true, date: '2024-10-25T10:00:00Z' },
        { studentId: 'STU002', studentName: 'Jane Smith', score: 5, total: 5, percentage: 100, passed: true, date: '2024-10-25T11:00:00Z' },
        { studentId: 'STU003', studentName: 'Bob Johnson', score: 3, total: 5, percentage: 60, passed: true, date: '2024-10-25T12:00:00Z' },
        { studentId: 'STU004', studentName: 'Alice Brown', score: 2, total: 5, percentage: 40, passed: false, date: '2024-10-25T13:00:00Z' },
        { studentId: 'STU005', studentName: 'Charlie Wilson', score: 4, total: 5, percentage: 80, passed: true, date: '2024-10-25T14:00:00Z' },
        { studentId: 'STU006', studentName: 'Diana Davis', score: 5, total: 5, percentage: 100, passed: true, date: '2024-10-25T15:00:00Z' },
        { studentId: 'STU007', studentName: 'Edward Miller', score: 3, total: 5, percentage: 60, passed: true, date: '2024-10-25T16:00:00Z' },
        { studentId: 'STU008', studentName: 'Fiona Garcia', score: 1, total: 5, percentage: 20, passed: false, date: '2024-10-25T17:00:00Z' },
        { studentId: 'STU009', studentName: 'George Lee', score: 4, total: 5, percentage: 80, passed: true, date: '2024-10-25T18:00:00Z' },
        { studentId: 'STU010', studentName: 'Helen Taylor', score: 3, total: 5, percentage: 60, passed: true, date: '2024-10-25T19:00:00Z' },
        // Additional results for trend analysis
        { studentId: 'STU001', studentName: 'John Doe', score: 5, total: 5, percentage: 100, passed: true, date: '2024-10-26T10:00:00Z' },
        { studentId: 'STU002', studentName: 'Jane Smith', score: 4, total: 5, percentage: 80, passed: true, date: '2024-10-26T11:00:00Z' },
        { studentId: 'STU003', studentName: 'Bob Johnson', score: 4, total: 5, percentage: 80, passed: true, date: '2024-10-26T12:00:00Z' },
        { studentId: 'STU004', studentName: 'Alice Brown', score: 3, total: 5, percentage: 60, passed: true, date: '2024-10-26T13:00:00Z' },
        { studentId: 'STU005', studentName: 'Charlie Wilson', score: 5, total: 5, percentage: 100, passed: true, date: '2024-10-26T14:00:00Z' }
    ];

    // Sample questions
    const sampleQuestions = [
        { question: 'What is the capital of France?', options: ['Paris', 'London', 'Berlin', 'Madrid'], correctAnswer: 0 },
        { question: 'Which planet is known as the Red Planet?', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'], correctAnswer: 1 },
        { question: 'What is 2 + 2?', options: ['3', '4', '5', '6'], correctAnswer: 1 },
        { question: 'Who wrote "To Kill a Mockingbird"?', options: ['J.K. Rowling', 'Harper Lee', 'Mark Twain', 'Ernest Hemingway'], correctAnswer: 1 },
        { question: 'What is the largest ocean on Earth?', options: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'], correctAnswer: 3 }
    ];

    // Only set sample data if no data exists
    if (!localStorage.getItem('students')) {
        localStorage.setItem('students', JSON.stringify(sampleStudents));
    }
    if (!localStorage.getItem('allResults')) {
        localStorage.setItem('allResults', JSON.stringify(sampleResults));
    }
    if (!localStorage.getItem('examQuestions')) {
        localStorage.setItem('examQuestions', JSON.stringify(sampleQuestions));
    }
}

// Logout functionality
document.getElementById('logout').addEventListener('click', function() {
    window.location.href = 'index.html';
});
