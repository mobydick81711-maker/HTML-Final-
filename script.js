var darkMode = false;

function toggleDarkMode() {
    darkMode = !darkMode;

    var bodyBackground = "";
    var bodyText = "";
    var barBackground = "";
    var panelBackground = "";
    var panelText = "";
    var borderColor = "";
    var headingColor = "";
    var buttonBackground = "";
    var controlBackground = "";
    var controlText = "";

    if (darkMode) {
        bodyBackground = "#242424";
        bodyText = "white";
        barBackground = "#303030";
        panelBackground = "#353535";
        panelText = "white";
        borderColor = "#666666";
        headingColor = "#ffaaaa";
        buttonBackground = "#8f4145";
        controlBackground = "#424242";
        controlText = "white";
    }

    
    //had to figure out how to do this, for loop works good here this is really reminiscent of python in js form
    //thank you internet for teaching me how to mix two coding languages.
    //unfortunate our hand was forced to use "document." for these but its the only way to have it direct affect html
    document.body.style.backgroundColor = bodyBackground;
    document.body.style.color = bodyText;

    var bars = document.querySelectorAll("header, footer");
    var i;
    for (i = 0; i < bars.length; i++) {
        bars[i].style.backgroundColor = barBackground;
        bars[i].style.color = panelText;
    }

    var panels = document.querySelectorAll(".page-title, .card, .form-container");
    for (i = 0; i < panels.length; i++) {
        panels[i].style.backgroundColor = panelBackground;
        panels[i].style.color = panelText;
        panels[i].style.borderColor = borderColor;
    }

    var headings = document.querySelectorAll(".card h2, .card h3");
    for (i = 0; i < headings.length; i++) {
        headings[i].style.color = headingColor;
    }

    var tableCells = document.querySelectorAll("th, td");
    for (i = 0; i < tableCells.length; i++) {
        tableCells[i].style.borderColor = borderColor;
    }

    var tableHeadings = document.querySelectorAll("th");
    for (i = 0; i < tableHeadings.length; i++) {
        tableHeadings[i].style.backgroundColor = buttonBackground;
        tableHeadings[i].style.color = panelText;
    }

    var buttons = document.querySelectorAll(".button, .submit-button, header button");
    for (i = 0; i < buttons.length; i++) {
        buttons[i].style.backgroundColor = buttonBackground;
        buttons[i].style.color = panelText;
    }

    var fields = document.querySelectorAll("input, select, textarea");
    for (i = 0; i < fields.length; i++) {
        fields[i].style.backgroundColor = controlBackground;
        fields[i].style.color = controlText;
        fields[i].style.borderColor = borderColor;
    }
}