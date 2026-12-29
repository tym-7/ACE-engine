// ello person snooping around the source files. this will likely not be finished by the time you see this so yeah.
// enjoy not seeing much.
import { kap, inst, voicesP, voicesO, songData, isPaused, getAsset } from "../../funky.js";

export let inEdit = false;
const section = 255;
let rows = 16; // drop to 15 if i need to do 0-15 stuff instead of 1-16
let sides = 2; // no fucking clue why there would be 3 or 1 i mean i guess blazin has 1
let sectionIndex = 0;
let selectedNote = null; // 0 time 1 lane 2 length 3 type 4 target 5 alt
let bpmSection = [];
let currentBpm = 0; // perhaps useless? i havent used it yet; bpmSection[sectionIndex] alr does it
let difficulty = "hard";
let noteMode = "place"; // place, delete, edit
let placeType = 0;
let placeTarget = 0;
let placeAlt = 0; // so basically placing a note would be songData.playerNotes.push([cell.time, cell.lane, 0, placeType, placeTarget, placeAlt]);

let muteInst = false;
let muteVoicesP = false;
let muteVoicesO = false;

let chars = [];
let speakers = [];

document.addEventListener("keydown", (e) => {
    if (e.key === "7") {
      if (isPaused) {
          renderEditor(intro);
          if (!chars) fetchList();
      }
    }
});
async function renderEditor(type) {
    if (type === intro) await editTransition();
}

async function editTransition() {
}

function renderGrid() {
    const size = 100;
    const lanes = songData.lanes;
    const startX = 75;
    const startY = 75;
    for (let s = 0; s < sides; s++) {
        let mustHit = null;
        if (s === 0) mustHit = true;
        const distance = s * (lanes * size + 30);
        for (let r = 0; r < rows; r++) {
            for (let l = 0; l < lanes; l++) {
                let color = BLACK;
                // ig check is row even lane odd white; lane odd row even white, otherwise both even even odd odd tinted im not rlly using black
                // i think i wanna tag "start" and "end" to each corresponding for cells so i can get a range eg 0 - 1600 ms and loop thro each player n opp note to know if they should be rendered int he sec
                // but also um i realized maybe thats stupid and i check each cell time eg one is 0-400ms second 401-800ms and if the note is in range of the cell i slap it in there
                const x = startX + distance + l * size;
                const y = startY + r * size;
                const cell = kap.add([
                    kap.rect(size, size),
                    kap.pos(x, y),
                    kap.color(color),
                    kap.area(),
                    kap.z(5),
                    "cell",
                    {
                        section: sectionIndex,
                        time: getTime(r),
                        row: r,
                        lane: l,
                        mustHit: mustHit,
                        hasNote: null
                    },
                    ]);
                cell.onClick(() => {
                    handleCell(cell);
                });
                // within lanes loop
                let sideId = [songData.playerNotes, songData.opponentNotes];
                for (let i = 0; i < sideId.length; i++) {
                    if (i === 0 && !mustHit) continue;
                    if (i === 1 && mustHit) continue;
                    let idk = sideId[i];
                    for (let n = 0; n < idk.length; n++) {
                        let note = idk[n];
                        if (note[1] === l && note[0] >= cell.time && note[0] < getTime(r + 1)) {
                            //kap.add shit
                            cell.hasNote = note;
                        }
                    }
                }
                // within lanes
            }
        }
    }
}
async function fetchList() {
    const c = await fetch("data/scripts/chars.txt");
    chars = c.text();
    const s = await fetch("data/scripts/speakers.txt");
    speakers = s = s.text();
}

function changeBpmSec(bpm) {
    bpmSection[sectionIndex] = bpm;
    currentBpm = bpm;
}
export function fillBpm() {
    bpmSection = [];
    for (let i = 0; i < section; i++) {
        bpmSection.push(songData.bpm);
    }
}
function clearAll() {
    songData.playerNotes = [];
    songData.opponentNotes = [];
}
function changeLanes(num) {
    songData.lanes = num;
}
function changeBpm(bpm) {
    songData.bpm = bpm;
}
function changeSpeed(num) {
    songData.scrollSpeed = num;
}
function changeDifficulty(num) {
    songData.difficulty = num;
} // honestly idk why i dont group up the number thing like i do with info and char but lowk its okay its fine
function changeInfo(type, name) {
    if (type === "name") songData.name = `${name}`;
    if (type === "composer") songData.composer = `${name}`;
    if (type === "charter") songData.charter = `${name}`;
}
function changeChar(type, char) {
    if (type === "opponent") songData.opponent = char;
    if (type === "player") songData.player = char;
    if (type === "speaker") songData.speaker = char;
    // try to load the guy's assets if they don't exist yet
    // i probably have to export songAssets, getSongAsset, and getAsset too then
}

function getTime(row) {
    let ms = 0;
    for (let i = 0; i < sectionIndex; i++) {
        const bpm = bpmSection[i];
        const beat = 60 / bpm;
        const sec = beat * 4;
        ms += sec * 1000;
    }
    let curBpm = bpmSection[sectionIndex];
    let sectionMs = (60 / curBpm) / 4 * 1000;
    ms += row * sectionMs;
    return ms;
}
function download() {
    songData.playerNotes.sort((a, b) => a[0] - b[0]);
    songData.opponentNotes.sort((a, b) => a[0] - b[0]);
    kap.downloadJSON(`chart-${difficulty}.json`, songData);
} // im thinking like would erect songs be like chart-erect-erect & chart-erect-nightmare since erect is a mix and it wants chart-mix-diff?
