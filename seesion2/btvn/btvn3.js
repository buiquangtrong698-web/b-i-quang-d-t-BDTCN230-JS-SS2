let nameboox = prompt("nhập tên sách");
let category = prompt("nhập loại sách");
let statu = prompt("trạng thái sách(có sẵn/đã mượn)");

if (category == "lịch sử" || category == "khoa học") {
    if (statu == "có sẵn") {
        console.log('sách có sẵn trong thư viện');
    } else if (statu == "đã mượn") {
        console.log('sách đã được mượn');
    }
}else if(category == "văn học" || category == "truyện"){
        console.log('sách này có thể đọc giải trí');
}
