function setup() {
	createCanvas(windowWidth, windowHeight);
	background(100);
}
var deviceWidth = window.innerWidth-10;
var deviceHeight = window.innerHeight-10;
var sped=8;
var score=0;
var x=generateRandomNumber(1, deviceWidth/10);
var y=generateRandomNumber(1, deviceHeight/10);
x=10*x;
y=10*y;
var f=255;
var e=generateRandomNumber(1,2);
if (e==1){
	e=4;
}
var z=e;
var l=0;
var m=0;
var x2=deviceWidth/2;
var y2=deviceHeight-deviceHeight/16;
var x1=x2-20;
var x3=x2+20;
var x4=x2+40;
var x5=0;
function draw() {
	deviceWidth = window.innerWidth-10;
	deviceHeight = window.innerHeight-10;
	x2=deviceWidth/2-x5;
	x1=x2-20;
	x3=x2+20;
	x4=x2+40;
	y2=deviceHeight-deviceHeight/16;
	if (z==1){
		l=20;
		m=20;
	}
	else if (z==2){
		l=-20;
		m=-20;
	}
	else if (z==3){
		l=-20;
		m=20;
	}
	else if (z==4){
		l=20;
		m=-20;
	}
	background(0,0,0,10)
	stroke(f,f,f);
	fill(f,f,f);
	rect(x, y,20);
	f=f-100;
	stroke(f,f,f);
	fill(f,f,f);
	rect(x-l,y-m,20);
	f=f-100;
	stroke(f,f,f);
	fill(f,f,f);
	rect(x-l*2, y-m*2,20);
	f=255;
	fill(255,255,255);
	rect(x1,y2,20)
	rect(x2,y2,20)
	if (score<50){
		rect(x3,y2,20)
	}
	if (score<25){
		rect(x4,y2,20)
	}
	fill(f,f,f);
	if (y<=0 && z==4){
		z=1;
	}
	else if (y<=0 && z==2){
		z=3;
	}
	else if (x<=0 && z==3){
		z=1;
	}
	else if (x<=0 && z==2){
		z=4;
	}
	else if (y>=deviceHeight && z==1){
		setTimeout(lose(),100)
	}
	else if (x>=deviceWidth && z==1){
		z=3;
	}
	else if (x>=deviceWidth && z==4){
		z=2;
	}
	if (z==1){
		x=x+sped
		y=y+sped
	}
	else if (z==2){
		x=x-sped
		y=y-sped
	}
	else if (z==3){
		x=x-sped
		y=y+sped
	}
	else if (z==4){
		x=x+sped
		y=y-sped
	}
	if (keyIsDown(37) && x1>=0){
		x5=x5+12
	}
	else if (keyIsDown(65) && x1>=0){
		x5=x5+12
	}
	if (keyIsDown(39) && x1<=deviceWidth-80){
		x5=x5-12
	}
	else if (keyIsDown(68) && x1<=deviceWidth-80){
		x5=x5-12
	}
	var d = dist(x, y, x2, y2);
	var d2 = dist(x, y, x1, y2);
	var d3 = dist(x, y, x3, y2);
	var d4 = dist(x, y, x4, y2);
	if (d<=20 && z==1){
		z=4;
		y=y-60;
		x=x+60;
		score=score+1;
		sped=sped+1/10
	}
	else if (d<=20 && z==3){
		z=2;
		y=y-60;
		x=x-60;
		score=score+1;
		sped=sped+1/10
	}
	else if (d2<=20 && z==3){
		z=2;
		y=y-60;
		x=x-60;
		score=score+1;
		sped=sped+1/10
	}
	else if (d2<=20 && z==1){
		z=4;
		y=y-60;
		x=x+60;
		score=score+1;
		sped=sped+1/10
	}
	else if (d3<=20 && z==3 && score<50){
		z=2;
		y=y-60;
		x=x-60;
		score=score+1;
		sped=sped+1/10
	}
	else if (d3<=20 && z==1 && score<50){
		z=4;
		y=y-60;
		x=x+60;
		score=score+1;
		sped=sped+1/10
	}
	else if (d4<=20 && z==3 && score<25){
		z=2;
		y=y-60;
		x=x-60;
		score=score+1;
		sped=sped+1/10
	}
	else if (d4<=20 && z==1 && score<25){
		z=4;
		y=y-60;
		x=x+60;
		score=score+1;
		sped=sped+1/10
	}
	fill(255,255,255)
	textSize(100);
	text("Score:"+score,25,100);
}
function generateRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}
function lose(){
	textSize(100);
	fill(255,255,255);
	text("YOU LOSE",deviceWidth/2-200,deviceHeight/2);
}
