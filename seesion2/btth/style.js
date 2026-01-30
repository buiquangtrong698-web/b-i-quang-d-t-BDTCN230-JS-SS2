
let username= prompt("mời nhập thông tin người dùng");
let role = prompt("mời nhập vai trò admin || studen || guest").TolowerCasse();
let acccount_balance = prompt ("mời nhập số dư tk ");
let card_startus = prompt("mời nhập trạng thái thẻ");
let date = prompt("số ngày quá hạn sách");

if(role=="admin"){
    console.log ('chào ${role} bạn có toàn quyền hệ thống');
}else if(role == "student"){
     console.log ('chào ${role} bạn có thể chọn sách ');
}else if(role == "guest"){
     console.log ('chào ${role} bạn chỉ có thể chọn sách tại chỗ ');
}else{
     console.log ("lỗi vai trò");
}

let check = username!=null && (role=="admin" || role=="student") && acccount_balance>0 && card_startus==true;
if(check) {
     console.log ("đủ điều kiện mượn sách");
}else{
     console.log ("không đủ điều kiện mượn sách ");
}

if (date==0){
     console.log ("cảm ơn bạn đã đúng hạn");
}else if(date>=1 && date<=5){
     console.log ("tổng tiền phạt",date*5000);
}else if(date>=6 && date<=10){
     console.log ("tổng tiền phạt",date*10000);
}else if(date>10){
     console.log ("tổng tiền phạt 200.000");
     card_startus = fals;
}else{
     console.log ('${date} không hợp lệ!');
}