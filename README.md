# SCM Calculator App

This project is a simple calculator web app built for a Software Configuration Management course. It uses only plain HTML, CSS, and JavaScript, with no frameworks, no package installation, and no build step.

The calculator includes:
- addition, subtraction, multiplication, and division
- decimal support
- clear and backspace actions
- keyboard input support
- a divide-by-zero message

## Run locally

### Option 1: Open the page directly
Open `app/index.html` in a browser.

### Option 2: Serve the project from a local web server
From the project root in PowerShell, run:

```powershell
cd D:\projects\calculator-case-study
python -m http.server 8000
```

Then open the following URL in your browser:

```text
http://localhost:8000/app/
```

This project is intentionally lightweight and can be used as a static front-end example for SCM coursework.
