let quantity = prompt("nhập số lượng sách trong thư viện");

if (quantity<10){
    console.log('thư viện ít sách');
}else if(quantity>=10 && quantity<=20){
    console.log('thư viện có số lượng sách vừa đủ');
}else if(quantity>20){
    console.log('thư viện có nhiều sách');
}