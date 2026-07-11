
// Function that returns a Promise when speaking is done
function greeting(name) {
    return new Promise((resolve) => {
        let utterance = new SpeechSynthesisUtterance(`Welcome ${name} sir`);
        
        // Resolve the promise when the speech completely finishes
        utterance.onend = () => resolve();
        utterance.onerror = () => resolve(); // Fallback for errors
        
        speechSynthesis.speak(utterance);
    });
}

// Orderly execution helper
async function greetAll() {
    await greeting("Sajib khan");
    await greeting("Rakib hassan");
    await greeting("Joy");
}

// Run the script
greetAll();
