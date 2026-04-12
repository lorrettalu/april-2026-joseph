// Puzzle Pieces
const ITEMS = [
    {
        id:'mug', label:'☕', name:'Mug',
        img: 'images/puzzle_pieces/png/puzzle_piece_1.png',
        msg:"I can't wait to drink coffee and/or tea together. Maybe some fancy wine? (Hopefully Sox doesn't knock it off)",
        x: 232, y: 430, w: 22, h: 24,
        pieceIdx: 0, found: false
    },
    {
        id:'monitor', label:'🖥️', name:'Monitor',
        img: 'images/puzzle_pieces/png/puzzle_piece_2.png',
        msg:"I'm excited to watch shows together every night. Severance Season 3! (Mobius can watch with us)",
        x: 469, y: 259, w: 214, h: 172,
        pieceIdx: 1, found: false
    },
    {
        id:'speaker', label:'🎙️', name:'Speaker',
        img: 'images/puzzle_pieces/png/puzzle_piece_3.png',
        msg:"We can listen to Zach Bryan, Dayglow, and more music together while we game!",
        x: 204, y: 353, w: 15, h: 25,
        pieceIdx: 2, found: false
    },
    {
        id:'notebook', label:'📓', name:'Notebook',
        img: 'images/puzzle_pieces/png/puzzle_piece_4.png',
        msg:"We can study/work together while you're working and I'm studying!",
        x: 314, y: 454, w: 39, h: 30,
        pieceIdx: 3, found: false
    },
    {
        id:'controller', label:'🎮', name:'Controller',
        img: 'images/puzzle_pieces/png/puzzle_piece_5.png',
        msg:"Let's play RE6 and other games in-person together, just like in Santa Barbara!",
        x: 24, y: 278, w: 40, h: 25,
        pieceIdx: 4, found: false
    },
    {
        id:'snacks', label:'🍿', name:'Snacks',
        img: 'images/puzzle_pieces/png/puzzle_piece_6.png',
        msg:"Eating snacks and McDonald's while playing League of Legends together will be very fun!!",
        x: 199, y: 525, w: 107, h: 43,
        pieceIdx: 5, found: false
    }
];

const SECRETS = [
    {
        id:'pic1', label:'🌸', name: 'Secret 1',
        img: 'images/764801036.648420.jpg',
        imgFull: 'images/764801036.648420.jpg',
        msg: "Hello Kitty Cafe! March 27, 2025",
        x: 446, y: 170, w: 26, h: 34,
        pieceIdx: 0, found: false
    },
    {
        id: 'pic2', label: '🌙', name: 'Secret 2',
        img: 'images/IMG_0741.png',
        imgFull: 'images/IMG_0741.png',
        msg: 'Park! January 30, 2026',
        x: 486, y: 161, w: 23, h: 32,
        pieceIdx: 1, found: false
    },
    {
        id: 'pic3', label: '📸', name: 'Secret 3',
        img: 'images/IMG_1283.png',
        imgFull: 'images/IMG_1283.png',
        msg: 'Mall! June 13, 2022',
        x: 516, y: 177, w: 24, h: 31,
        pieceIdx: 2, found: false
    },
    {
        id: 'pic4', label: '📱', name: 'Secret 4',
        img: 'images/IMG_4346.png',
        imgFull: 'images/IMG_4346.png',
        msg: 'a long, long time ago...June 17, 2023',
        x: 545, y: 140, w: 24, h: 33,
        pieceIdx: 3, found: false

    },
    {
        id: 'pic5', label: '🫧', name: 'Secret 5',
        img: 'images/IMG_7759.png',
        imgFull: 'images/IMG_7759.png',
        msg: 'Medieval Times! March 25, 2025',
        x: 588, y: 167, w: 23, h: 32,
        pieceIdx: 4, found: false
    },
    {
        id: 'pic6', label: '🧁', name: 'Secret 6',
        img: 'images/IMG_8675.png',
        imgFull: 'images/IMG_8675.png',
        msg: 'Beach! August 16, 2025',
        x: 620, y: 149, w: 27, h: 33,
        pieceIdx: 5, found: false
    },
    {
        id: 'pic7', label: '🦋', name: 'Secret 7',
        img: 'images/IMG_8678.png',
        imgFull: 'images/IMG_8678.png',
        msg: 'Beach Painting hehe August 17, 2025',
        x: 652, y: 161, w: 29, h: 38,
        pieceIdx: 6, found: false
    }
];

// Build Puzzle Slots
const grid = document.getElementById('puzzle-grid');
ITEMS.forEach(item => {
    const slot = document.createElement('div');
    slot.className = 'puzzle-slot';
    slot.id = `slot-${item.pieceIdx}`;
    slot.innerHTML = `<img class="slot-img" src="${item.img}" alt="?"/><span class="slot-empty">?</span>`;
    grid.appendChild(slot);
});

// Build Secret Slots
const secretsGrid = document.getElementById('secrets-grid');
SECRETS.forEach(secret => {
    const slot = document.createElement('div');
    slot.className = 'puzzle-slot secret-slot';
    slot.id = `secret-slot-${secret.pieceIdx}`;
    slot.innerHTML = `
        <img class="slot-img" src="${secret.img}" alt="${secret.name}" />
        <span class="slot-empty">?</span>
    `;
    secretsGrid.appendChild(slot);
});

function onItemFound(item) {
    document.getElementById(`slot-${item.pieceIdx}`).classList.add('found');
    const found = ITEMS.filter(i => i.found).length;
    document.getElementById('progress-text').textContent = `${found} / 6`;
    document.getElementById('progress-fill').style.width = `${(found/6)*100}%`;

    const log = document.getElementById('message-log');
    const empty = log.querySelector('.log-empty');
    if (empty) empty.remove();

    /*
    if (found > 1) {
        const div = document.createElement('div');
        div.className = 'log-divider';
        div.innerHTML = '<span>☽</span>';
        log.prepend(div);
    }*/

    const entry = document.createElement('div');
    entry.className = 'log-entry';
    entry.innerHTML = `<span class="log-icon">${item.label}</span><span>${item.msg}</span>`;
    log.prepend(entry);

    if (ITEMS.every(i => i.found)) {
        setTimeout(() => document.getElementById('win-overlay').classList.add('show'), 700);
    }
}

function resetGame() {
    ITEMS.forEach(i => i.found = false);
    document.getElementById('win-overlay').classList.remove('show');
    document.getElementById('progress-text').textContent = '0 / 6';
    document.getElementById('progress-fill').style.width = '0%';
    document.getElementById('secrets-progress-text').textContent = '0 / 7';
    document.getElementById('secrets-progress-fill').style.width = '0%';
    document.querySelectorAll('.puzzle-slot').forEach(s => s.classList.remove('found'));
    document.querySelectorAll('.secret-slot').forEach(s => s.classList.remove('found'));
    document.getElementById('message-log').innerHTML = '<p class="log-empty">Nothing found yet...<br>explore the room!</p>';
    if (window._p5inst) {
        window._p5inst.remove();
    }
    startSketch();
}

function onSecretFound(secret) {
    document.getElementById(`secret-slot-${secret.pieceIdx}`).classList.add('found');
    const found = SECRETS.filter(s => s.found).length;
    document.getElementById('secrets-progress-text').textContent = `${found} / 7`;
    document.getElementById('secrets-progress-fill').style.width = `${(found / 7) * 100}%`;

    const log = document.getElementById('message-log');
    const empty = log.querySelector('.log-empty');
    if (empty) empty.remove();

    const entry = document.createElement('div');
    entry.className = 'log-entry';
    entry.innerHTML = `<span class="log-icon">${secret.label}</span><span>${secret.msg}</span>`;
    log.prepend(entry);
}

function showImageOverlay(imgSrc) {
    document.getElementById('img-overlay-src').src = imgSrc;
    document.getElementById('img-overlay').classList.add('show');
}

let imgOverlayTimeout = null;

function showImageOverlay(imgSrc) {
    const overlay = document.getElementById('img-overlay');
    const card = document.getElementById('img-overlay-card');

    // Clear any existing timer
    if (imgOverlayTimeout) {
        clearTimeout(imgOverlayTimeout);
        card.classList.remove('fading');
    }

    // Show it
    document.getElementById('img-overlay-src').src = imgSrc;
    overlay.classList.add('show');

    // Start fade out after 3 seconds
    imgOverlayTimeout = setTimeout(() => {
        card.classList.add('fading');
        // Remove after fade animation completes
        setTimeout(() => {
            overlay.classList.remove('show');
            card.classList.remove('fading');
        }, 600);
    }, 3000);
}

function startSketch() {
    window._p5inst = new p5(function(p) {
        const W = 683, H = 854;
        let bgImg;
        let puzzle5;
        let popup = null;
        let bgMusic;
        let clickSound;
        let musicStarted;

        p.preload = function() {
            bgImg = p.loadImage('images/background.PNG');
            puzzle5 = p.loadImage('images/puzzle_pieces/png/puzzle_piece_5.png');
            bgMusic = p.loadSound('sound/music.mp3');
            clickSound = p.loadSound('sound/click.mp3');
        };

        function getCanvasSize() {
            let w = Math.min(window.innerWidth - 280, 683);
            let h = Math.round(w * (854/683));
            return { w, h };
        }

        p.setup = function() {
            let { w, h } = getCanvasSize();
            let cnv = p.createCanvas(w, h);
            cnv.parent('canvas-container');
            p.textFont('Nunito');
            bgMusic.setVolume(0.4);
        };

        p.windowResized = function() {
            let { w, h } = getCanvasSize();
            p.resizeCanvas(w, h);
        }

        function scaleItems() {
            let scaleX = p.width / 683;
            let scaleY = p.height / 854;
            return ITEMS.map(item => ({
                ...item,
                x: item.x * scaleX,
                y: item.y * scaleY,
                w: item.w * scaleX,
                h: item.h * scaleY
            }));
        }

        p.draw = function() {
            if (bgImg) p.image(bgImg, 0, 0, 683, 854);
            else { p.background(210, 195, 230); }
            if (popup) {
                drawPopup();
                popup.timer--;
                if (popup.timer < 70) popup.alpha = p.map(popup.timer, 70, 0, 255, 0);
                if (popup.timer <= 0) popup = null;
            }

            /*
            // debug
            ITEMS.forEach((item, i) => {
                p.noFill();
                p.stroke(255, 0, 0);
                p.strokeWeight(2);
                p.rect(item.x, item.y, item.w, item.h);

                p.noStroke();
                p.fill(255, 0, 0);
                p.textSize(11);
                p.textAlign(p.LEFT, p.TOP);
                p.text(item.id, item.x + 3, item.y + 3);
            });
            SECRETS.forEach((item, i) => {
                p.noFill();
                p.stroke(255, 0, 0);
                p.strokeWeight(2);
                p.rect(item.x, item.y, item.w, item.h);

                p.noStroke();
                p.fill(255, 0, 0);
                p.textSize(11);
                p.textAlign(p.LEFT, p.TOP);
                p.text(item.id, item.x + 3, item.y + 3);
            });

            p.noStroke();
            p.fill(10, 10, 0, 160);
            p.rect(10, 50, 200, 22, 6);
            p.fill(255, 255, 0);
            p.textSize(11);
            p.text(`mouse: ${p.mouseX}, ${p.mouseY} canvas: ${p.width}x${p.height}`, 14, 57);
            // end debug */
        };

        function drawPopup() {
            let item = popup.item;
            let a = popup.alpha;
            let bw = 360, bh = 70;
            /*
            let bx = p.width / 2 - bw / 2;
            let scrollTop = document.querySelector('.game-scroll').scrollTop;
            let visibleBottom = scrollTop + document.querySelector('.game-scroll').clientHeight;
            let by = visibleBottom - bh - 18;*/
            let gameScroll = document.querySelector('.game-scroll');
            let scrollTop  = gameScroll.scrollTop;
            let scrollLeft = gameScroll.scrollLeft;

            // Get the visible height of the scroll container
            let visibleHeight = Math.min(gameScroll.clientHeight, gameScroll.getBoundingClientRect().height);

            let bx = scrollLeft + (gameScroll.clientWidth / 2) - (bw / 2);
            let by = scrollTop + visibleHeight - bh - 18;

            // Clamp so it never leaves the canvas
            bx = Math.max(4, Math.min(bx, p.width  - bw - 4));
            by = Math.max(4, Math.min(by, p.height - bh - 4));
            //let by = p.height - bh - 18;

            // glass pill box shape
            p.noStroke();
            p.fill(255, 255, 255, a * 0.78);
            p.rect(bx, by, bw, bh + 10, 48);
            p.noFill();
            p.stroke(180, 150, 230, a * 0.65);
            p.strokeWeight(1.8);
            p.rect(bx, by, bw, bh + 10, 48);

            // icon
            p.noStroke();
            p.textSize(26); p.textAlign(p.LEFT, p.CENTER);
            p.fill(80, 50, 140, a);
            p.text(item.label, bx + 18, by + 32);

            // name
            p.textSize(12.5); p.fill(90, 60, 160, a);
            p.text(item.name, bx + 54, by + 24);

            // message
            p.textSize(10.5); p.fill(120, 90, 170, a);
            p.textLeading(14);
            p.text(item.msg, bx + 54,  by + 20, bw - 70, bh);

            // found badge
            p.fill(140, 200, 170, a * 0.9);
            p.rect(bx + bw - 84, by + 12, 72, 20, 999);
            p.fill(255, 255, 255, a);
            p.textSize(9); p.textAlign(p.CENTER, p.CENTER);
            p.text('Found!', bx + bw - 48, by + 22);
        }

        p.mousePressed = function() {
            if (p.getAudioContext().state !== 'running') {
                p.getAudioContext().resume();
            }
            if (!musicStarted && bgMusic) {
                bgMusic.loop();
                musicStarted = true;
            }
            ITEMS.forEach(item => {
                if (!item.found &&
                    p.mouseX >= item.x && p.mouseX <= item.x + item.w &&
                    p.mouseY >= item.y && p.mouseY <= item.y + item.h) {
                item.found = true;
                clickSound.play();
                popup = { item, alpha: 255, timer: 260 };
                onItemFound(item);
                }
            });
            SECRETS.forEach(secret => {
                if (!secret.found &&
                    p.mouseX >= secret.x && p.mouseX <= secret.x + secret.w &&
                    p.mouseY >= secret.y && p.mouseY <= secret.y + secret.h) {
                        secret.found = true;
                        if (clickSound) clickSound.play();
                        popup = { item: secret, alpha: 255, timer: 260 };
                        onSecretFound(secret);
                        showImageOverlay(secret.img);
                }
            });
        };
    });
}

startSketch();