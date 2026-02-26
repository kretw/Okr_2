//ОТВЕТ НА ТЕОРИЮ: С

//Задание 2
function del3(){
    for (let i = 1; i <= 30; i++) {
        if (i % 3 === 0) {
            console.log(i);
        }
    }
}
del3();

//Задание 3
function getOlder(a) {
    let old = '';
    let max = 0;

    for (let name in a) {
        if (a[name] > max) {
            max = a[name];
            old = name;
        }
    }
    return old;
}
const a = {"Катя": 18, "Юля": 29, "Аня": 15};
console.log(getOlder(a)); 

//Задание 4
function groupy(arr) {
    let res = {};
    for (let i = 0; i < arr.length; i++) {
        let str = arr[i];
        let len = str.length;
        if (res[len] === undefined) {
            res[len] = [];
        }   
        res[len].push(str);
    }
    return res;
}
const strings = ["лошадка", "лошадк", "лошад", "лоша"];
console.log(groupy(strings));

//Задание 5 
//в index.html и script.js