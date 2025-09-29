

let player;
let bullets = [];
let cubes = [];
let cols = 8;
let rows = 3;
let cubeW = 40;
let cubeH = 30;
let gameWon = false;

function setup() {
	createCanvas(400, 400);
	player = new Player();
	// wall of cubes
	cubes = [];
	for (let r = 0; r < rows; r++) {
		for (let c = 0; c < cols; c++) {
			cubes.push(new Cube(20 + c * (cubeW + 5), 30 + r * (cubeH + 5)));
		}
	}
}

function draw() {
	background(30);
	if (gameWon) {
		fill(0, 255, 0);
		textSize(32);
		textAlign(CENTER, CENTER);
		text('You Win!', width / 2, height / 2);
		return;
	}

	// Draw cubes
	let cubesLeft = 0;
	for (let cube of cubes) {
		if (!cube.destroyed) {
			cube.show();
			cubesLeft++;
		}
	}
	if (cubesLeft === 0) {
		gameWon = true;
	}

	// Draw  player
	player.show();
	player.update();

	// Draw bullets
	for (let i = bullets.length - 1; i >= 0; i--) {
		bullets[i].update();
		bullets[i].show();
		// Remove bullet if off screen
		if (bullets[i].offscreen()) {
			bullets.splice(i, 1);
			continue;
		}
		// Check collision with cubes
		for (let cube of cubes) {
			if (!cube.destroyed && bullets[i] && bullets[i].hits(cube)) {
				cube.hit();
				bullets.splice(i, 1);
				break;
			}
		}
	}
}

function keyPressed() {
	if (keyCode === LEFT_ARROW) {
		player.setDir(-1);
	} else if (keyCode === RIGHT_ARROW) {
		player.setDir(1);
	} else if (key === ' ' || keyCode === UP_ARROW) {
		// Shoot bullet
		if (!gameWon) bullets.push(new Bullet(player.x + player.w / 2, player.y));
	}
}

function keyReleased() {
	if (keyCode === LEFT_ARROW || keyCode === RIGHT_ARROW) {
		player.setDir(0);
	}
}

class Player {
	constructor() {
		this.w = 40;
		this.h = 20;
		this.x = width / 2 - this.w / 2;
		this.y = height - this.h - 10;
		this.dir = 0;
		this.speed = 5;
	}
	setDir(d) {
		this.dir = d;
	}
	update() {
		this.x += this.dir * this.speed;
		this.x = constrain(this.x, 0, width - this.w);
	}
	show() {
		fill(0, 200, 255);
		rect(this.x, this.y, this.w, this.h, 5);
		// Draw a triangle to show "facing up"
		fill(255, 255, 0);
		triangle(this.x + this.w / 2, this.y - 10, this.x + this.w / 2 - 8, this.y, this.x + this.w / 2 + 8, this.y);
	}
}

class Bullet {
	constructor(x, y) {
		this.x = x;
		this.y = y;
		this.r = 4;
		this.speed = 8;
	}
	update() {
		this.y -= this.speed;
	}
	show() {
		fill(255, 100, 100);
		noStroke();
		ellipse(this.x, this.y, this.r * 2);
	}
	offscreen() {
		return this.y < 0;
	}
	hits(cube) {
		return (
			this.x > cube.x &&
			this.x < cube.x + cube.w &&
			this.y > cube.y &&
			this.y < cube.y + cube.h
		);
	}
}

class Cube {
	constructor(x, y) {
		this.x = x;
		this.y = y;
		this.w = cubeW;
		this.h = cubeH;
		this.hp = 3;
		this.destroyed = false;
	}
	hit() {
		this.hp--;
		if (this.hp <= 0) {
			this.destroyed = true;
		}
	}
	show() {
		if (this.destroyed) return;
		// Color changes with hp
		if (this.hp === 3) fill(0, 255, 0);
		else if (this.hp === 2) fill(255, 255, 0);
		else fill(255, 0, 0);
		rect(this.x, this.y, this.w, this.h, 5);
		fill(0);
		textAlign(CENTER, CENTER);
		textSize(16);
		text(this.hp, this.x + this.w / 2, this.y + this.h / 2);
	}
}
