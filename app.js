//simulated ic database
const eligibleMyKads = ['050923102052', '050221030525', '010203040506', '010201020102'];

// Start with empty transaction list and with initial data for demo (050923102052)
const INITIAL_TRANSACTIONS = [
  { mykad: '050923102052', station: 'Tapah', time: new Date('2025-11-28T16:00:00') },
  { mykad: '050923102052', station: 'SeriIskandar', time: new Date('2025-11-25T03:30:00')},
  {mykad: '010201020102', station: 'SungaiSiput', time: new Date('2025-11-25T04:10:00')}
];

const transactions = []; 


// Function to load initial transactions for demo
function loadInitialTransactions() {
    transactions.length = 0; // clear
    INITIAL_TRANSACTIONS.forEach(t => transactions.push({ ...t })); // copy values
    updateTransactionListDisplay();
}

// Function to add a new transaction dynamically into const transactions = []; 
function addTransaction(mykad, station) {
    const currentTime = new Date();
    transactions.push({ mykad, station, time: currentTime });
    console.log('Transaction added:', { mykad, station, time: currentTime });
    updateTransactionListDisplay();
}

// Show current transactions (demo helper)
function updateTransactionListDisplay() {
  const listEl = document.getElementById('transactionList');
  listEl.innerHTML = '';
  transactions.forEach(txn => {
    const item = document.createElement('li');
    item.textContent = `${txn.mykad} - ${txn.station} - ${txn.time.toLocaleString()}`;
    listEl.appendChild(item);
  });
}

// Function to calculate distance between stations (dummy values for demo)
function getDistance(station1, station2) {
    const distances = {
        'Tapah-BatuGajah': 101,
        'BatuGajah-Tapah': 101,
        'Ipoh-BatuGajah': 30,
        'SeriIskandar-BatuGajah': 20,
        'Lumut-BatuGajah': 78,
        'SungaiSiput-BatuGajah': 120,
    };
// if same then distance is 0
    if (station1 === station2) return 0;
    return distances[`${station1}-${station2}`] || 9999;  //check in the distances list or if station is unknown
}


//Check fraud function
function checkFraud(newMyKad, newStation, newTime){
    for(const txn of transactions){
        if(txn.mykad === newMyKad){ //current myKad is same as previous transaction
            const distance = getDistance(txn.station,newStation);
            const timeDiff=Math.abs(newTime-txn.time)/(1000*60*60); //time difference in hours
            if(distance>100 && timeDiff<1){
                return true; //fraud detected
            }
        }
    }
    return false; //no fraud detected
}



//function to check eligibility
function checkEligibility() {
    //get input value
    const mykad=document.getElementById('mykadInput').value.trim();

    if (!mykad) {
        result.textContent = "Please enter or scan a MyKad number first.";
        result.className = 'message error';
        return; // stop further processing
    }

    //set current station and time (you can change station as needed)
    const currentStation = 'BatuGajah';
    const currentTime = new Date();
    console.log("checkEligibility called");

    //check for fraud first
    const result = document.getElementById('result');
    if(checkFraud(mykad, currentStation, currentTime)){
    result.textContent = "Fraud detected! Transaction denied.";
    result.className = 'message error';
    } else {
        if(eligibleMyKads.includes(mykad)){ //if mykad is in eligible list
            result.textContent = "Eligible for fuel subsidy price";
            result.className = 'message success';
            addTransaction(mykad, currentStation);
        } else {
            result.textContent = "Not eligible for fuel subsidy price";
            result.className = 'message error';
        }
    }
}


// Simulate QR code scanning by filling in a sample MyKad number
function simulateScan() {
    const sampleMyKad = '050923102052';  // simulate scanning this MyKad
    const inputField = document.getElementById('mykadInput');
    inputField.value = sampleMyKad;
    inputField.disabled = true;  // disable input after scan
    
    //show qr has been scanned
    const result = document.getElementById('result');
    result.textContent = "QR Code scanned! MyKad number filled.";
    result.className = 'message info';
}


function resetForm() {
    const inputField = document.getElementById('mykadInput');
    inputField.value = '';
    inputField.disabled = false;  // enable input again
    const result = document.getElementById('result');
    result.textContent = '';
    result.className = '';
}

function clearForm() {
    const input = document.getElementById('mykadInput');
    const result = document.getElementById('result');
    input.value = '';
    input.disabled = false;
    result.textContent = '';
    result.className = '';
}

function updateTransactionHistory() {
    const historyElem = document.getElementById('transactionHistory');
    historyElem.innerHTML = ''; // clear existing

    transactions.slice(-5).reverse().forEach(txn => {
        const li = document.createElement('li');
        li.textContent = `MyKad: ${txn.mykad} | Station: ${txn.station} | Time: ${txn.time.toLocaleString()}`;
        historyElem.appendChild(li);
    });
}


function resetDemoData() {
    loadInitialTransactions();
    alert("Demo data restored!");
}

// Load initial transactions on page load
window.onload = loadInitialTransactions;




