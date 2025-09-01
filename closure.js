// closure hosce emn ekta jinish jeta ekta function er modde arekta function thakte pare, seta ke baire acces kora bujhay:
// jdio ba eta mathar opur diye jacceh

function add(){
   let count = 10;

    return function (){
        count++;
        console.log('ami kaj kortesi', count)
    }
}

const call = add();
call()

const rohimcounter = add();
rohimcounter()
rohimcounter()
rohimcounter()
rohimcounter()

// ekhane ekta arekta notun bisoy janlam seta hosce ekta function er vitore ami direct return er maddomeo call kore dite pari