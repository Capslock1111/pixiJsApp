import * as PIXI from 'pixi.js';
import * as PIXI_sound from "@pixi/sound";

const { Application, Assets, Sprite, Graphics, Text, Color } = PIXI;
const walkSound = PIXI_sound.Sound.from({ url: "../walk-sound.mp3" })
walkSound.volume = 0.1;
const jumpSound = PIXI_sound.Sound.from({ url: "../jump-sound.mp3" })
jumpSound.volume = 0.1;

const app = new Application();
await app.init({ background: '#1099bb', resizeTo: window, width: 1280, height: 720 });
document.body.appendChild(app.canvas);

const texture = await PIXI.Assets.load('../backG.jpg');
const backgroundSprite = new PIXI.Sprite(texture);
backgroundSprite.width = app.screen.width;
backgroundSprite.height = app.screen.height;

app.stage.addChild(backgroundSprite);

const alien2texture = await Assets.load(
  'https://pixijs.com/assets/eggHead.png',
);
const character = new Sprite(alien2texture);

character.anchor.set(0.5);

character.x = app.screen.width / 2;
character.y = app.screen.height / 1.4;

app.stage.addChild(character);

const batTexture = await Assets.load(
  '../bat.png',
);
const characterBat = new Sprite(batTexture);
characterBat.scale.set(0.3);

characterBat.anchor.set(0.5);

characterBat.x = app.screen.width / 2;
characterBat.y = app.screen.height / 2;

app.stage.addChild(characterBat);

window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    walkSound.play();
    character.x += 15;
  } else if (event.key === "ArrowLeft") {
    character.x -= 15;
    walkSound.play();
  }

  if (event.key === "ArrowDown") {
    character.scale.y = 0.5;

  }

  window.addEventListener("keyup", (event) => {
    if (event.key === 'ArrowDown') {
      character.scale.y = 1;

    }
  })
});
const message = new Text({
  text: "Helo world!!!",
  style: {
    fontFamily: "Arial",
    fontSize: 48,
    fill: 0xffd700,
    align: "center",
    stroke: {
      color: 0x8b4513,
      width: 5,
    },
    dropShadow: {
      color: 0x000000,
      alpha: 0.7,
      blur: 5,
      angle: Math.PI / 4,
      distance: 3,
    },
  },
});
message.anchor.set(0.5);
message.x = app.screen.width / 2;
message.y = 100;
app.stage.addChild(message);

const textBackground = new Graphics();
textBackground.roundRect(
  message.x - message.width / 2 - 20,
  message.y - message.height / 2 - 15,
  message.width + 40,
  message.height + 30,
  20
);
textBackground.fill({ color: 0x1a3a5a, alpha: 0.7 });
app.stage.addChildAt(textBackground, app.stage.children.indexOf(message));

let isJumping = false;
let velocityY = 0;
const gravity = 0.5;
const jumpForce = -15;
const groundLevel = app.screen.height - 100;

window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !isJumping) {
    isJumping = true;
    velocityY = jumpForce;
    jumpSound.play();
  }
});
app.ticker.add((delta2) => {
  if (isJumping) {
    velocityY += gravity;
    character.y += velocityY;

    if (character.y >= groundLevel) {
      character.y = groundLevel;
      isJumping = false;
      velocityY = 0;
    }
  }
});

const islandTexture = await Assets.load(
  '../floating-island.png',
);
const island = new Sprite(islandTexture);

island.anchor.set(0.5);
island.x = app.screen.width / 2;
island.y = app.screen.height / 3;
island.scale.set(0.3);

app.stage.addChild(island);

const islandConfig = {
  speedX: 2.0,
  elasticity: 0.9,
  floatAmplitude: 15,
  floatSpeed: 0.04,
  floatTime: 0,
  moveRange: 700,
  centerX: app.screen.width / 2
};

let time = 0;
let starTwinkleTime = 0;

app.stage.addChild(island);

app.ticker.add((timeInfo) => {
  const delta = timeInfo.deltaTime;

  time += 0.03 * delta;
  starTwinkleTime += 0.02 * delta;

  island.x += islandConfig.speedX * delta;


  const islandHalfWidth = (island.width * island.scale.x) / 2;

  if (island.x - islandHalfWidth < 0) {
    island.x = islandHalfWidth;
    islandConfig.speedX = Math.abs(islandConfig.speedX) * islandConfig.elasticity;
    console.log("Отскок от левой стены");
  }

  else if (island.x + islandHalfWidth > app.screen.width) {
    island.x = app.screen.width - islandHalfWidth;
    islandConfig.speedX = -Math.abs(islandConfig.speedX) * islandConfig.elasticity;
    console.log("Отскок от правой стены");
  }
});
const batConfig = {
  speedX: 1.5,
  speedY: 0.3,
  elasticity: 0.95,
  floatAmplitude: 20,
  floatSpeed: 0.03,
  floatTime: 0
};

let time2 = 0;
let starTwinkleTime2 = 0;

app.ticker.add((timeInfo) => {
  const delta = timeInfo.deltaTime;

  time2 += 0.03 * delta;
  starTwinkleTime2 += 0.02 * delta;

  batConfig.floatTime += batConfig.floatSpeed * delta;

  const floatOffset = Math.sin(batConfig.floatTime) * batConfig.floatAmplitude;
  characterBat.y += batConfig.speedY * delta + floatOffset * 0.1;

  characterBat.x += batConfig.speedX * delta;

  const batHalfWidth = (characterBat.width * characterBat.scale.x) / 2;
  const batHalfHeight = (characterBat.height * characterBat.scale.y) / 2;

  if (characterBat.x - batHalfWidth < 0) {
    characterBat.x = batHalfWidth;
    batConfig.speedX = Math.abs(batConfig.speedX) * batConfig.elasticity;
    console.log("Отскок от левой стены");
  }


  else if (characterBat.x + batHalfWidth > app.screen.width) {
    characterBat.x = app.screen.width - batHalfWidth;
    batConfig.speedX = -Math.abs(batConfig.speedX) * batConfig.elasticity;
    console.log("Отскок от правой стены");
  }

  if (characterBat.y - batHalfHeight < 0) {
    characterBat.y = batHalfHeight;
    batConfig.speedY = Math.abs(batConfig.speedY) * batConfig.elasticity;
    console.log("Отскок от верхней стены");
  }

  else if (characterBat.y + batHalfHeight > app.screen.height) {
    characterBat.y = app.screen.height - batHalfHeight;
    batConfig.speedY = -Math.abs(batConfig.speedY) * batConfig.elasticity;
    console.log("Отскок от нижней стены");
  }

  characterBat.rotation += batConfig.speedX * 0.001 * delta;

  if (characterBat.rotation > 0.1) characterBat.rotation = 0.1;
  if (characterBat.rotation < -0.1) characterBat.rotation = -0.1;
});
