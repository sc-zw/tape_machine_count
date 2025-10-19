//function print(x) {process.stdout.write(x);}
//function reverse(s) { return s.split('').reverse().join('');} 
function step(feed,f) {
    if (feed.length > 19) return "fO";
    for (k in f) if ( feed.indexOf(k) > -1 ) {feed = feed.replace(k,f[k]); return feed;}
    return "HALT";
}

function resetTape() {
    tape = tape_orig;
}
function plotTape() {
    pen.clearRect(0, 0, canvas.width, canvas.height);
    pen.fillText(tape,10,200);
}
function update_tape() {
    tape = step(tape,f);
    console.log(tape);
    plotTape();
}

function changeFont() {
    font_index++;
    if (font_index > num_fonts - 1) font_index = 0;
    pen.font = fonts[font_index]; 
}
function changeSpeed() {
    clearInterval(interval);
    speed_index++;
    if (speed_index > num_speeds - 1) speed_index = 0;
    interval = setInterval(update_tape, speeds[speed_index]);
}


