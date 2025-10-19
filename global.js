let canvas = document.getElementById("canvas");
let pen = canvas.getContext("2d");
pen.fillStyle = "#FFFFF";
let interval;
let num_speeds = 7;
let speed_index = 4;
let speeds = [10,25,50,100,250,500,750];
let num_fonts = 5;
let fonts = ["150px Courier New","150px Arial","150px Georgia","150px Garamond","150px Tahoma"];
let font_index = 0;
pen.font = fonts[font_index]; 
canvas.style.top = "100px";
canvas.style.left = "50px";
let tape_orig = "f|O|"
let tape = tape_orig;

let f = {}
f['f|'] = '|f'
f['fO'] = 'Of'
f['f'] = 'h'

f['Oh'] = 'g|'
f['|h'] = 'iO'
f['|i'] = 'iO'
f['Oi'] = 'g|'
f['i'] = 'g|'
f['|g'] = 'g|'
f['Og'] = 'gO'
f['g'] = 'f'

