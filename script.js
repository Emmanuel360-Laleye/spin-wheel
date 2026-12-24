const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");

const spinButton = document.getElementById("spinButton");
const result = document.getElementById("result");

const prizes = [
    {
        number: 1,
        text: "BETTER LUCK\nNEXT TIME",
        type: "lose",
        color: "#673de6"
    },
    {
        number: 2,
        text: "SPIN AGAIN",
        type: "again",
        color: "#f13c78"
    },
    {
        number: 3,
        text: "BETTER LUCK\nNEXT TIME",
        type: "lose",
        color: "#3156c9"
    },
    {
        number: 4,
        text: "R150 CASH\nWINNER",
        type: "cash",
        color: "#159a72"
    },
    {
        number: 5,
        text: "BETTER LUCK\nNEXT TIME",
        type: "lose",
        color: "#8c42bb"
    },
    {
        number: 6,
        text: "BETTER LUCK\nNEXT TIME",
        type: "lose",
        color: "#3156c9"
    },
    {
        number: 7,
        text: "SPIN AGAIN",
        type: "again",
        color: "#f13c78"
    },
    {
        number: 8,
        text: "SPIN AGAIN",
        type: "again",
        color: "#e59a16"
    },
    {
        number: 9,
        text: "FREE SNEAKER\nOF YOUR CHOICE",
        type: "sneaker",
        color: "#159a72"
    },
    {
        number: 10,
        text: "BETTER LUCK\nNEXT TIME",
        type: "lose",
        color: "#8c42bb"
    }
];

const center = canvas.width / 2;
const radius = center - 10;
const slice = (Math.PI * 2) / prizes.length;

let rotation = 0;
let spinning = false;


// DRAW THE WHEEL

function drawWheel() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();

    ctx.translate(center, center);
    ctx.rotate(rotation);

    prizes.forEach((prize, index) => {

        const start = index * slice - Math.PI / 2;
        const end = start + slice;

        // Draw wheel section

        ctx.beginPath();
        ctx.moveTo(0, 0);

        ctx.arc(
            0,
            0,
            radius,
            start,
            end
        );

        ctx.closePath();

        ctx.fillStyle = prize.color;
        ctx.fill();

        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 5;
        ctx.stroke();


        // Draw prize number and text

        const middle = start + slice / 2;

        ctx.save();

        ctx.rotate(middle);

        ctx.textAlign = "right";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#ffffff";

        ctx.font = "bold 25px Arial";

        ctx.fillText(
            prize.number,
            radius - 25,
            -20
        );

        ctx.font = "bold 17px Arial";

        const lines = prize.text.split("\n");

        lines.forEach((line, i) => {

            ctx.fillText(
                line,
                radius - 25,
                15 + (i * 22)
            );

        });

        ctx.restore();

    });


    // Centre circle

    ctx.beginPath();

    ctx.arc(
        0,
        0,
        55,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "#ffffff";
    ctx.fill();

    ctx.strokeStyle = "#171421";
    ctx.lineWidth = 8;
    ctx.stroke();

    ctx.fillStyle = "#171421";
    ctx.font = "bold 20px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillText("LUCKY", 0, -10);
    ctx.fillText("DRAW", 0, 15);

    ctx.restore();

}


// SHOW WINNING RESULT

function showResult(prize) {

    result.className = "";

    if (prize.type === "cash") {

        result.innerHTML =
            "🏆 CONGRATULATIONS!<br> YOU WON R150 CASH!";

        result.style.color = "#159a72";

    }

    else if (prize.type === "sneaker") {

        result.innerHTML =
            "👟 JACKPOT!<br> YOU WON A FREE SNEAKER OF YOUR CHOICE!";

        result.style.color = "#159a72";

    }

    else if (prize.type === "again") {

        result.innerHTML =
            "🎉 YOU WON ANOTHER SPIN!<br> Try your luck again!";

        result.style.color = "#e59a16";

    }

    else {

        result.innerHTML =
            "💜 BETTER LUCK NEXT TIME!<br> Thanks for playing!";

        result.style.color = "#673de6";

    }

}


// SPIN FUNCTION

function spinWheel() {

    if (spinning) return;

    spinning = true;

    spinButton.disabled = true;
    spinButton.innerText = "SPINNING...";

    result.innerHTML = "Good luck! The wheel is spinning...";


    // Randomly select a winning section

    const winningIndex = Math.floor(
        Math.random() * prizes.length
    );

    const extraSpins = 6;

    // Calculate final wheel rotation so selected prize
    // stops directly beneath the fixed pointer.

    const targetAngle =
        (Math.PI * 2 * extraSpins) -
        ((winningIndex + 0.5) * slice);

    const fullRotation =
        (rotation % (Math.PI * 2) + Math.PI * 2) %
        (Math.PI * 2);

    const finalRotation =
        rotation + targetAngle - fullRotation;

    const startRotation = rotation;

    const duration = 5000;

    const startTime = performance.now();


    function animate(currentTime) {

        const elapsed = currentTime - startTime;

        const progress = Math.min(
            elapsed / duration,
            1
        );

        // Smooth stopping animation

        const easeOut =
            1 - Math.pow(1 - progress, 5);

        rotation =
            startRotation +
            (finalRotation - startRotation) * easeOut;

        drawWheel();


        if (progress < 1) {

            requestAnimationFrame(animate);

        }

        else {

            rotation = finalRotation % (Math.PI * 2);

            drawWheel();

            // Display winning prize

            showResult(prizes[winningIndex]);

            spinning = false;

            spinButton.disabled = false;

            spinButton.innerText = "SPIN AGAIN";

        }

    }

    requestAnimationFrame(animate);

}


// BUTTON EVENT

spinButton.addEventListener("click", spinWheel);


// INITIALISE WHEEL

drawWheel();