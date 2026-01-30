let NameBook = prompt("Nhập tên sách:");
let UserName = prompt("Nhập tên người dùng:");
let BookStatus = prompt("Tình trạng sách(có sẵn, đã mượn, không có sẵn):").trim().toLowerCase();
let numberOfDay = +prompt("Nhập số ngày mượn:").trim().toLowerCase();

let have_a_library_card = prompt("Bạn có thẻ thư viện không?(có/không):").trim().toLowerCase();

if (BookStatus === "có sẵn" && have_a_library_card) {
    console.log("Chúc mừng, bạn có thể mượn sách này");

} else if (BookStatus === "đã mượn" && numberOfDay < 30) {
    if (have_a_library_card === "có") {
        console.log("Sách đang được mượn, vui lòng đợi đến khi trả lại");

    } else if (have_a_library_card === "không") {
        console.log("Bạn không thể mượn sách nếu không có thẻ thư viện");

    }
} else if (BookStatus === "không có sẵn") {
    console.log("Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau");
} else {
    console.log("Thông tin không hợp lệ, vui lòng nhập lại");

}