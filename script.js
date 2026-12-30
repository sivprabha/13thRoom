let currentTimeline = "present";
function enterMansion() {
    document.querySelector(".landing").style.display = "none";

    document.getElementById("mansion")
        .classList.remove("hidden");
}

function openRoom(roomName) {

    if (roomName === "Library") {
        document.getElementById("mansion").classList.add("hidden");
        document.getElementById("library").classList.remove("hidden");
    }

    else if (roomName === "Study") {
        document.getElementById("mansion").classList.add("hidden");
        document.getElementById("study").classList.remove("hidden");
    }
}

function findClue() {
    if (currentTimeline === "present") {
        document.getElementById("clueMessage").innerHTML =
            "You found a torn diary. The number 4 is written inside!";
    } else {
        document.getElementById("clueMessage").innerHTML =
            "The book is empty. Perhaps it contains something in the present.";
    }
}

function findKey() {
    if (currentTimeline === "past") {
        document.getElementById("clueMessage").innerHTML =
            "You found a golden key. Its tag has the number 7!";
    } else {
        document.getElementById("clueMessage").innerHTML =
            "The key is missing. It may have existed in the past.";
    }
}

function backToHall() {
    document.getElementById("library").classList.add("hidden");
    document.getElementById("room13").classList.add("hidden");
    document.getElementById("mansion").classList.remove("hidden");
}
function checkPassword() {
    let password = document.getElementById("password").value;

    if (password === "47") {
        document.getElementById("result").innerHTML =
            "Secret room unlocked!";

        document.getElementById("unlockRoom").classList.remove("hidden");
    } else {
        document.getElementById("result").innerHTML =
            "Wrong password. Try again!";
    }
}
function showPast() {
    currentTimeline = "past";

    document.getElementById("library").style.backgroundImage =
        "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.7)), url('images/library-past.jpg')";

    document.getElementById("timelineMessage").innerHTML =
        "You travelled to the past. The library was once beautiful.";
}

function showPresent() {
    currentTimeline = "present";

    document.getElementById("library").style.backgroundImage =
        "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.7)), url('images/library.jpg')";

    document.getElementById("timelineMessage").innerHTML =
        "You returned to the present. The library is abandoned.";
}
function enterRoom13() {
    document.getElementById("library").classList.add("hidden");
    document.getElementById("room13").classList.remove("hidden");
}
function activateClock() {
    document.getElementById("finalMessage").innerHTML =
        "The clock strikes 12:13... Time was never broken. You were the missing piece.";
}
function readDiary() {

    document.getElementById("studyMessage").innerHTML =
        "The diary reads: At 12:13, the hidden room will awaken.";

}

function viewPhoto() {

    document.getElementById("studyMessage").innerHTML =
        "The photograph shows a mysterious clock frozen at 12:13.";

}