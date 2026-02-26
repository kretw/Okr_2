let keys = []; 
document.addEventListener('keydown', function(event) {
    let key = event.key;
    let Press = false;
    for (let i = 0; i < keys.length; i++) {
        if (keys[i] === key) {
            Press = true;
            break;
        }
    }
    if (!Press) {
        keys.push(key);
        document.getElementById('screen').textContent += key;
    }
});