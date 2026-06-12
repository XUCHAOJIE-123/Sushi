let overAllTexture
function cube(type,x,y,w,h,d,clrSideLight,clrSideDark,clrTop,corner=0){
	push()
		translate(x,y)
		push()	
			shearY(-PI/8)
			fill(clrSideDark ||0 )
			rect(0,0,w,d,corner)
		pop()	
		push()
			shearY(PI/8)
			fill( clrSideLight|| 50)
			rect(0,0,-h,d ,corner)

		pop()	
		push()
			shearY(PI/8)
			shearX(-PI/3.6)
			fill(clrTop || 255)
			rect(1,0,-h-2,-w*13/16,corner)
			if (type=="rice"){
				// stroke(80,120)
				fill(255)
				
				for(var i=0;i<h-8;i+=8){
					for(var o=0;o<w-8;o+=8){
						push()
						translate(-i-noise(i,o,mouseX/20)*12,-o-noise(i,o)*12)
						rotate(noise(i,o,mouseX/20))
						ellipse(0,0,10,6)
						pop()
					}
				}
			}
			if (type=="tuna"){
				fill(252,186,186,150)
				shearY(0.2)
				for(var i=15;i<w-30;i+=15){
					rect(0,-i,-h,5)
				}
			}
			if (type=="salmon"){
				shearX(PI/3.6)
				shearY(-PI/8)
				stroke(80,120)
				fill(255,50,50)
				
				for(var i=0;i<h;i+=4){
					let xx = -i
					let yy = -noise(x,y,i)*w*1.2-5
					ellipse(xx,yy,20)
				}
			}

		pop()	

	pop()
}

class Sushi{
	constructor(args){
		let def = {
			pid: random(1000),
		}
		Object.assign(def,args)
		Object.assign(this,def)
	}
	draw(){
		noStroke()
		push()
			translate(this.p.x,this.p.y)
			let depth = 45
			cube('rice',0,0,80,50,depth,
					 '#333','#111','#ddd',3)
			rotate(sin(frameCount/10+this.p.y)/10)
			cube('egg',0,0-25 + sin(mouseY/50+this.p.x/20+frameCount/40)*10,80,50,15,
					 '#ffd559','#e5bd57','#f7e30c',2)
		
				let xx = 0
				let yy = 0-50 + sin(mouseY/50+this.p.y/20+frameCount/40)*10
				if (!this.hasTuna){
					pop()
					return
				}
				cube('tuna',xx,yy,80,50,20,
					  '#9b2929','#c93030','#fc2f2f',2)
				translate(xx,yy)
			for(var i=0;i<10;i++){
				push()
					fill(60+ noise(this.pid,i,200)*150, 
							 122+ noise(this.pid,i,200)*150, 86)
					strokeWeight(2)
					stroke(40+ noise(this.pid,i,200)*150, 
							 102+ noise(this.pid,i,200)*150, 66)
					
					
					shearY(PI/8)
					shearX(-PI/8)
					rect(noise(i,1000,xx/10)*100-50 ,
							 noise(i,500,yy/10)*100-90,
							8,10)
				pop()
			}
		pop()
		
		
	}
	update(){
		if (dist(this.p.x,this.p.y,mouseX,mouseY)<50 & mouseIsPressed){
			this.p.x = mouseX
			this.p.y = mouseY
		}
// 		this.p.x+=cos(frameCount/10+ this.p.x/100)*2
// 		this.p.y+=sin(frameCount/10)*2
// 		// if (this.p.x>width+100){
// 		// 	this.p.x-=width+100
// 		// }
		
// 		if (this.p.y<-100){
// 			this.p.y+=height+100
// 		}
	}
}

let sushis = []
function setup() {
	createCanvas(800,800);
	background(100);
	
	drawingContext.shadowColor = color(30,30)
	drawingContext.shadowOffsetY = 3
	overAllTexture=createGraphics(width,height)
	overAllTexture.loadPixels()
	// noStroke()
	for(var i=0;i<width+50;i++){
		for(var o=0;o<height+50;o++){
			overAllTexture.set(i,o,color(100,noise(i/3,o/3,i*o/50)*random([0,30,60])))
		}
	}
	overAllTexture.updatePixels()
	var rowIndex =0
	// drawingContext.shadowColor = color(30,30)
	// drawingContext.shadowBlur =20;
	for(var i=0;i<width;i+=150){
		
		for(var o=0;o<height;o+=150){
			let orP = createVector(i,o + (rowIndex%2==0?50:-50))
			sushis.push(new Sushi({
				p: orP,
				orP: orP.copy(),
				hasTuna: random()>0.1
		
			}))
		}
		rowIndex++
	}
// 	sushis.push(new Sushi({
// 		p: createVector(width/2,height/2)
		
// 	}))
}
let stickAng = 0
function draw() {
	fill(200);
	rect(0,0,width,height)
	sushis.forEach(sushi=>{
		sushi.update()
		sushi.draw()
	})
	push()
		translate(mouseX,mouseY)
		fill(237, 236, 215)
		rotate(-PI/8)
		rotate(-stickAng)
		rect(20,0,width/2,10)
		translate(0,(PI/8-stickAng)*200)
		rotate(stickAng)
		stickAng = lerp(stickAng,mouseIsPressed?PI/8:0,0.8)
		rect(20,0,width/2,10)
	pop()
	
	push()
		blendMode(MULTIPLY)
		image(overAllTexture,0,0)
	pop()
}