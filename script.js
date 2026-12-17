window.onload = function () {

    let a = '';
    let b = '';
    let expressionResult = '';
    let Operation = null;

    const outputLabel = document.getElementById("result-text");
    const toggleBtn = document.getElementById("btn-f")
    const advancedPanel = document.getElementById("advanced-panel")
    const ClearBtn = document.getElementById("btn-all-clear")
    const BackspaceBtn = document.getElementById("btn-backspace")

    const OperationBtn = document.querySelectorAll(".func:not(.rem):not(.res)")
    const DigitBtn = document.querySelectorAll(".num")
    const ResultBtn = document.querySelectorAll(".res")
    const HistoryList = document.getElementById("history-list");

    function factorial(n) {
        if (n < 0 || n > 18) return "Error";
        let result = 1;
        for (let i = 2; i <= n; i++) result *= i;
        return result;
    }

    function toggleAdvancePanel() {
        if (advancedPanel) {
            advancedPanel.classList.toggle("hidden");
        }
    }

    function ClearAll() {
        a = '';
        b = '';
        expressionResult = '';
        Operation = null;
        outputLabel.innerHTML = '0';
    }

    function AddToHistory(parametr) {
        const Welcome = document.getElementById("hello-text");
        if (Welcome)
            Welcome.remove();

        const li = document.createElement("li");
        li.className = "history-item";

        switch (parametr) {
            case 0:
                li.innerHTML = `
                <div class="history-expr">${a} ${Operation} ${b}</div>
                <div class="history-res">= ${expressionResult}</div>
                `
                break;
            case 1:
                li.innerHTML = `
                <div class="history-expr"> ${Operation}(${a})</div>
                <div class="history-res">= ${expressionResult}</div>
                `
                break;
        }
        HistoryList.prepend(li);
    }

    function Equal() {
        if (a === '' || b === '' || !Operation) {
            outputLabel.innerHTML = 'Error';
            return;
        }

        switch (Operation) {
            case '*':
                expressionResult = (+a) * (+b);
                break;
            case '/':
                expressionResult = (+a) / (+b);
                break;
            case '+':
                expressionResult = (+a) + (+b);
                break;
            case '-':
                expressionResult = (+a) - (+b);
                break;

        }

        AddToHistory(0);
        a = expressionResult.toString();
        b = '';
        expressionResult = '';
        Operation = null;

        outputLabel.innerHTML = a;
    }

    function ResultWrite(ResultVal) {
        if (a === '') {
            outputLabel.innerHTML = 'Error';
            return;
        }

        switch (ResultVal) {
            case 'btn-equals':
                Equal();
                return;
            case 'btn-sqrt':
                Operation = "sqrt";
                expressionResult = Math.sqrt((+a));
                break;
            case 'btn-procent':
                Operation = 'procent';
                expressionResult = (+a) / 100;
                break;
            case 'btn-square':
                Operation = 'square';
                expressionResult = (+a) * (+a);
                break;
            case 'btn-cube':
                Operation = 'cub';
                expressionResult = (+a) * (+a) * (+a);
                break;
            case 'btn-fact':
                Operation = 'fact';
                expressionResult = factorial((+a));
                break;
        }

        if (expressionResult !== "Error") {
            AddToHistory(1);
            b = '';
            Operation = null;
            a = expressionResult.toString();
            outputLabel.innerHTML = a;
        }
        else
            outputLabel.innerHTML = "Error";
    }

    function ButtonWrite(digit) {
        if (!Operation) {
            if (digit !== '.' || (digit === '.' && !a.includes('.'))) {
                a += digit;
                outputLabel.innerHTML = a;
            }
        } else {
            if (digit !== '.' || (digit === '.' && !b.includes('.'))) {
                b += digit;
                outputLabel.innerHTML = b;
            }
        }
    }

    function ButtonDelete() {
        if (!Operation) {
            if (a !== '') {
                a = a.slice(0, -1);
                outputLabel.innerHTML = a;
            }
        } else {
            if (b !== '') {
                b = b.slice(0, -1);
                outputLabel.innerHTML = b;
            }
        }
    }

    function OperationWrite(OperVal) {
        if (a === '') return;
        Operation = OperVal;
        outputLabel.innerHTML = 0;
    }



    toggleBtn.onclick = toggleAdvancePanel;
    ClearBtn.onclick = ClearAll;
    BackspaceBtn.onclick = ButtonDelete;

    OperationBtn.forEach(function (button) {
        button.onclick = function () {
            const operValue = button.innerHTML;
            OperationWrite(operValue);
        }
    })

    DigitBtn.forEach(function (button) {
        button.onclick = function () {
            const digitValue = button.innerHTML;
            ButtonWrite(digitValue);
        }
    });

    ResultBtn.forEach(function (button) {
        button.onclick = function () {
            const resultValue = button.id;
            ResultWrite(resultValue);
        }
    });

}