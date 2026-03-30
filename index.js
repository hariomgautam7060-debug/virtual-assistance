


const button = document.querySelector('.butt');
const content = document.querySelector('.content');
const voice = document.querySelector('.image2');

function speak(text) {
    const text_speak = new SpeechSynthesisUtterance(text);
    text_speak.rate = 1;
    text_speak.pitch = 1;
    text_speak.volume = 1;
    text_speak.lang = "hi-IN";
    window.speechSynthesis.speak(text_speak);
}

function wishme() {
    const day = new Date();
    const hours = day.getHours();
    if (hours >= 0 && hours < 12) {
        speak("Good morning sir");
    } else if (hours >= 12 && hours < 16) {
        speak("Good afternoon sir");
    } else {
        speak("Good evening sir");
    }
}

window.onload = wishme; 

//  Speech Recognition 
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new SpeechRecognition();

recognition.continuous = false;
recognition.interimResults = false;

recognition.onresult = (event) => {
    let transcript = event.results[0][0].transcript;
    content.innerText = transcript;
    takecommand(transcript.toLowerCase());
};

recognition.onend = () => {
    button.style.display = "flex";
    voice.style.display = "none";
};

button.addEventListener('click', () => {
    recognition.start();
    button.style.display = "none";
    voice.style.display = "block";
});

function takecommand(message) {
    if (message.includes("hello")) {
        speak("Hello sir, how can I help you?");
    }
    else if (message.includes("who are you")) {
        speak("I am a virtual assistant, created by Hariom sir");
    }
    else if (message.includes("open youtube")) {
        speak("Opening YouTube");
        window.open("https://www.youtube.com", "_blank");
    }
    else if (message.includes("open google")) {
        speak("Opening Google");
        window.open("https://www.google.com", "_blank");
    }
    else if (message.includes("open whatsapp")) {
        speak("Opening WhatsApp");
        window.open("https://www.whatsapp.com", "_blank");
    }
    else {
        speak(`Searching ${message}`);
        window.open(`https://www.google.com/search?q=${message}`, "_blank");
    }
}
