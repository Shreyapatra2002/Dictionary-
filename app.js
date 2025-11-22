const url = "https://api.dictionaryapi.dev/api/v2/entries/en/";
const resultDiv = document.getElementById("result");
const soundButton = document.getElementById("sound");
let audio = new Audio();

async function results() {
    try {
        const text = document.getElementById("text").value;
        const response = await fetch(`${url}${text}`);
        const data = await response.json();

        if (!response.ok) {
            throw new Error("Result not found");
        }

        const wordData = data[0];
        const definitions = wordData.meanings[0].definitions[0];

        resultDiv.innerHTML = `
            <h2><strong>Word:</strong> ${wordData.word}</h2>
            <button id="sound" onclick="playSound()">
                <i class="fa-solid fa-volume-high"></i>
            </button>
            <p><strong>Part of Speech:</strong> ${wordData.meanings[0].partOfSpeech}</p>
            <p><strong>Meaning:</strong> ${definitions.definition === undefined ? "Not Found" : definitions.definition}</p>
            <p><strong>Example:</strong> ${definitions.example === undefined ? "Not Found" : definitions.example}</p>
        `;

        const audioUrl = wordData.phonetics.find(phonetic => phonetic.audio)?.audio;
        if (audioUrl) {
            audio.src = audioUrl;
            soundButton.style.display = "inline-block";
        } else {
            soundButton.style.display = "none";
        }

        resultDiv.style.visibility = "visible";
    } catch (error) {
        resultDiv.innerHTML = "<p>Sorry, the word could not be found!</p>";
        resultDiv.style.visibility = "visible";
    }
}

function playSound() {
    if (audio.src) {
        audio.play();
    }
}

document.getElementById("btn").addEventListener("click", results);