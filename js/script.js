const calculation = document.getElementById('calculation');

function insert(value) {
    if (calculation.innerText === '0' && value == '.') {
        calculation.innerText = '0.';
    } 
    else if (calculation.innerText === '0'){
        calculation.innerText = value;
    } else {
        calculation.innerText += value;
    }
}

function clearScreen() {
    calculation.innerText = "0";
}

function calculate() {
    calculation.innerText = eval(calculation.innerText);
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');

    const btn = document.getElementById('themeBtn');

    if (document.body.classList.contains('dark-mode')) {
        btn.innerHTML = "Light Mode 🌞";
        document.body.style.backgroundColor = "#712945";
    } else {
        btn.innerHTML = "Dark Mode 🌘";
        document.body.style.backgroundColor = "#f5dbe8";
    }
}