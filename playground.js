// ===========================================
// FairLens Playground
// AI Fairness Calculator
// ===========================================

function calculateFairness() {

    const tool = document.getElementById("tool").value;
    const metric = document.getElementById("metric").value;
    const dataset = parseInt(document.getElementById("dataset").value);

    if (isNaN(dataset) || dataset <= 0) {

        alert("Please enter a valid dataset size.");

        return;

    }

    let score = 0;

    // Dataset influence
    if (dataset < 500) {

        score = 68;

    }

    else if (dataset < 1000) {

        score = 78;

    }

    else if (dataset < 5000) {

        score = 88;

    }

    else {

        score = 95;

    }

    // Tool adjustment
    switch(tool){

        case "Fairlearn":
            score += 2;
            break;

        case "IBM AI Fairness 360":
            score += 3;
            break;

        case "Responsible AI Toolbox":
            score += 2;
            break;

        case "SHAP":
            score += 1;
            break;

        default:
            score += 0;

    }

    // Metric adjustment
    switch(metric){

        case "Equalized Odds":
            score -= 2;
            break;

        case "Predictive Parity":
            score -= 1;
            break;

        default:
            break;

    }

    if(score > 100){

        score = 100;

    }

    let status = "";
    let recommendation = "";

    if(score >= 90){

        status = "Excellent";

        recommendation =
        "The model demonstrates strong fairness performance. Continue periodic monitoring and testing using diverse datasets.";

    }

    else if(score >= 80){

        status = "Good";

        recommendation =
        "The model performs well but should be monitored regularly to detect potential bias after deployment.";

    }

    else if(score >= 70){

        status = "Moderate";

        recommendation =
        "Some fairness concerns exist. Consider balancing the dataset and evaluating additional fairness metrics.";

    }

    else{

        status = "Needs Improvement";

        recommendation =
        "High risk of bias detected. Improve data quality, retrain the model, and apply bias mitigation techniques.";

    }

    document.getElementById("score").innerHTML = score + "%";

    document.getElementById("status").innerHTML = status;

    document.getElementById("recommendation").innerHTML = recommendation;

    const scoreElement = document.getElementById("score");

    const statusElement = document.getElementById("status");

    if(score >= 90){

        scoreElement.style.color = "#2E7D32";
        statusElement.style.color = "#2E7D32";

    }

    else if(score >= 80){

        scoreElement.style.color = "#8B5E3C";
        statusElement.style.color = "#8B5E3C";

    }

    else if(score >= 70){

        scoreElement.style.color = "#E67E22";
        statusElement.style.color = "#E67E22";

    }

    else{

        scoreElement.style.color = "#C0392B";
        statusElement.style.color = "#C0392B";

    }

}