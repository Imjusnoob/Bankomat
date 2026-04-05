// Användare samt deras pin-koder och kontobalanser
let users = [
    {
       User: "Victor", username: "victor", pin: 1127, balance: 1000 },
    {
       User: "Sara", username: "sara", pin: 4312, balance: 2000 },
    
    {  User: "Elias", username: "elias", pin: 6000, balance: 100 }
];    
  
let currentUser = null;
let currentInput = "";

function updateDisplay(message) {
    document.getElementById("display").innerText = message;
}

// Funktion för att mata in siffror för pin eller summa via appendDigit i HTML
function appendDigit(digit) {
    currentInput += digit.toString();
    document.getElementById("pin").value = currentInput;
}

// Rensar aktuell inmatning
function clearInput() {
    currentInput = "";
    document.getElementById("pin").value = "";
}


function login() {
    if (currentUser) {
        updateDisplay("Du är redan inloggad som " + currentUser.username);
        clearInput();
        return;
    }
//hämtar pin-koden från user-strängen
let enteredPin = parseInt(currentInput);
    let user = users.find(u => u.pin === enteredPin);
    if (user) {
        currentUser = user;
        updateDisplay("Inloggad som " + currentUser.username);
        
    } else {
        updateDisplay("Felaktig PIN-kod");
        clearInput();
    }
    
} 

function logout() {
    if (!currentUser) {
        updateDisplay("Ingen användare inloggad");
        return;
    }
    currentUser = null;
    updateDisplay("Utloggad");
    clearInput();
}

function showBalance() {
    if (!currentUser) {
        updateDisplay("Ingen användare inloggad");
        return;
    }
    updateDisplay("Saldo: " + currentUser.balance + " kr");
}

function deposit() {
    if (!currentUser) {
        updateDisplay("Ingen användare inloggad");
        return;
    }

    let amount = Math.floor(parseFloat(currentInput));
    if (isNaN(amount) || amount <= 0) {
        updateDisplay("Ogiltigt belopp");
        clearInput();
        return;
    }

    currentUser.balance += amount;
    updateDisplay(`Insatt: ${amount} kr Nytt saldo: ${currentUser.balance} kr`);
    clearInput();
}

function withdraw() {
    if (!currentUser) {
        updateDisplay("Ingen användare inloggad");
        return;
    }

    let amount = Math.floor(parseFloat(currentInput));
    if (isNaN(amount) || amount <= 0) {
        updateDisplay("Ogiltigt belopp");
        clearInput();
        return;
    }

    if (amount > currentUser.balance) {
        updateDisplay("Otillräckligt saldo");
        clearInput();
        return;
    }

    currentUser.balance -= amount;
    updateDisplay(`Uttaget: ${amount} kr Nytt saldo: ${currentUser.balance} kr`);
    clearInput();

}