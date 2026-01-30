let nameboox = prompt("nhập tên sách");
let author = prompt("nhập tên tác giả");
let year = prompt("nhập năm xuất bản");

if(year===2026){
    console.log('đây là sách mới');
}else if(year>=2021 && year<2026){
    console.log('đây là sách khá mới');
}else{
    console.log('sách đã cũ');
}