let namebook = prompt("Nhập tên sách:");
let currentSituation = prompt("Nhập trạng thái sách (co san / da muon):");
let yearOfRelease = prompt("Nhập năm xuất bản:");

yearOfRelease = Number(yearOfRelease);
currentSituation = currentSituation.toLowerCase();

let currentDay = new Date();
let theCurrentYear = currentDay.getFullYear();

let yearOfIssue = theCurrentYear - yearOfRelease;

if (currentSituation === "co san" && yearOfIssue <= 5) {
    console.log("Sách này mới và có sẵn để mượn");
} else if (currentSituation === "da muon" && yearOfIssue <= 10) {
    console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
} else if (currentSituation === "da muon" && yearOfIssue > 10) {
    console.log("Sách này đã mượn và khá cũ");
} else if (currentSituation === "co san" && yearOfIssue > 5) {
    console.log("Sách này có sẵn nhưng đã lâu năm");
}
