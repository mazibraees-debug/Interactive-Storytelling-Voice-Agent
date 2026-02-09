console.log("JS LOADED SUCCESSFULLY");

let STORY = {};
let currentNode = "start";

const storyBox = document.getElementById("story-box");
const choicesDiv = document.getElementById("choices");
const startBtn = document.getElementById("start-btn");


// =====================
// 🔊 SPEAK
// =====================
function speak(text, callback=null) {

    const utter = new SpeechSynthesisUtterance(text);

    utter.onend = () => {
        if (callback) callback();
    };

    speechSynthesis.cancel();
    speechSynthesis.speak(utter);
}


// =====================
// 🎤 LISTEN (NEW)
// =====================
function listen() {

    const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        console.log("Mic not supported in this browser");
        return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.interimResults = false;

    recognition.start();

    recognition.onresult = (event) => {
        const text = event.results[0][0].transcript.toLowerCase();
        console.log("You said:", text);

        handleVoiceChoice(text);
    };

    recognition.onerror = () => {
        console.log("Mic error");
    };
}


// =====================
// 🎯 HANDLE VOICE INPUT
// =====================
function handleVoiceChoice(userInput) {

    const node = STORY[currentNode];
    const choices = node.choices;

    for (let key in choices) {
        if (userInput.includes(key)) {
            currentNode = choices[key];
            showNode();
            return;
        }
    }

    speak("Please say one of the options.");
}


// =====================
// 📦 LOAD STORY
// =====================
async function loadStory() {

    const res = await fetch("/stories");
    const allStories = await res.json();

    const keys = Object.keys(allStories);
    const randomKey = keys[Math.floor(Math.random() * keys.length)];

    STORY = allStories[randomKey];

    console.log("Loaded:", randomKey);
}


// =====================
// 📖 SHOW NODE
// =====================
function showNode() {

    const node = STORY[currentNode];

    storyBox.innerText = node.text;

    choicesDiv.innerHTML = "";

    for (let choice in node.choices) {

        const btn = document.createElement("button");

        btn.innerText = choice;

        btn.onclick = () => {
            currentNode = node.choices[choice];
            showNode();
        };

        choicesDiv.appendChild(btn);
    }

    // speak then listen
    speak(node.text, listen);
}


// =====================
// 🚀 START
// =====================
startBtn.onclick = async () => {

    await loadStory();

    currentNode = "start";

    speak("Welcome adventurer. Your story begins now.", showNode);
};
