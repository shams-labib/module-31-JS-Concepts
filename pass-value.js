// amra jokhon ekta variable theke onno variable e data pathai tokhon seta copy obostay pathai, mane orginal man change hoy na setar copy man ta onno variable e jay etake "PASS BY VALUE" bole

function changeValue(x) {
  x = 100;
}

let num = 50;
changeValue(num);

// console.log(num); // 50 (original unchanged)

// arekta bisoy seta hosce jdi kono non primitive value mane "ARRAY AND OBJECT" eder modde kono main variable e man pathaile seta functipon er vitore kajer pore chnage hoye jay, era ekta refarrence hisebe kaj kore ejonnno etake 'VALUE BY REFERRANCE' bole mamah

const manik = {name: 'manik', balance: 5000}
const roton = {name: 'roton', balance: 40000}

function call(person1, person2){
    person1.balance = 0;
    person2.balance = roton.balance / 2;
    const total = person1.balance + person2.balance;
    return total;
}

console.log(call(manik, roton))