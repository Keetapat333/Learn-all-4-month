const subjectObject = {
    "Front-end": {
        "HTML": ["Links", "Images", "Tables" , "Lists"],
        "CSS": ["Borders", "Margins", "Backgrounds", "Float"],
        "Javascript": ["Variables", "Operators", "Conditions"]
    },
    "Back-end": {
        "PHP": ["Variables", "Strings", "Arrays"],
        "SQL": ["SELECT", "UPDATE", "DELETE"]
    }
}

window.onload = function() {
    const subjectSel = document.getElementById("subject");
    const topicSel = document.getElementById("topic");
    const chapterSel = document.getElementById("chapter");

    for (let x in subjectObject) {
        subjectSel.options[subjectSel.options.length] = new Option(x, x);
    }
    
    subjectSel.onchange = function() {
        chapterSel.length = 1;
        topicSel.length = 1;

        for (let y in subjectObject[this.value]) {
            topicSel.options[topicSel.options.length] = new Option(y, y);
        }
    }
    topicSel.onchange = function() {
        chapterSel.length = 1;
        let z = subjectObject[subjectSel.value][this.value];
        for (var i = 0; i < z.length; i++) {
            chapterSel.options[chapterSel.options.length] = new Option(z[i], z[i]);
        }
    }
}