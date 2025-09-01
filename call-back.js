// mane ekta function jokhon onno function er vitore call hobe setakei muloto calback function bole

function greet(name, say){
   console.log('Hello' + name);
   say();
}

function sayHi(){
    console.log('Goodbye!')
}

greet('labib', sayHi);