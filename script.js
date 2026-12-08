
const code = document.getElementById("code");
const output = document.getElementById("output");
const language = document.getElementById("language");
const runBtn = document.getElementById("runBtn");

runBtn.addEventListener("click", function () {
    const selected = language.value;
    const source = code.value;

    if (selected === "HTML") {
        output.srcdoc = source;
    }
    else if (selected === "CSS") {
        output.srcdoc = `
            <style>${source}</style>
            <h2>CSS Preview</h2>
            <p>Your CSS is running!</p>
        `;
    }
    else if (selected === "JavaScript") {
        output.srcdoc = `
            <script>
            try {
                ${source}
            } catch(error) {
                document.body.innerText = error;
            }
            <\/script>
        `;
    }
    else {
        output.srcdoc = `
            <h3>Backend compiler required</h3>
            <p>${selected} execution will be connected soon.</p>
        `;
    }
});

document.getElementById("themeBtn")
    .addEventListener("click", function() {
        document.body.classList.toggle("light");
    });
