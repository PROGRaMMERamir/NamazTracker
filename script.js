let namazStatus = [false, false, false, false, false];

function markDone(index) {
    namazStatus[index] = true;
    document.getElementById("status" + index).innerText = "✅";
}

function resetNamaz() {
    for (let i = 0; i < namazStatus.length; i++) {
        namazStatus[i] = false;
        document.getElementById("status" + i).innerText = "❌";
    }
}
