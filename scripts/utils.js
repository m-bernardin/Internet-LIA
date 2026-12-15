function checkLoginToken(){
    if(!document.cookie.includes("loggedInUser")){ 
        rejectUser();
        return false;
    }
    console.log("returning true");
    return true;
}
function rejectUser(){
    window.location.replace("login.html");
    console.log("returning false");
}
function getLoggedInUser(){
    return document.cookie.split("=")[1];
}
function calculateBalance(account){
    var balance=account.opening_balance
    for(var transactionNum=0;transactionNum<account.transactions.length;transactionNum++){
        if(account.transactions[transactionNum].transaction_type=="withdrawal")balance-=account.transactions[transactionNum].amount;
        else balance+=account.transactions[transactionNum].amount;
    }
    return balance;
}
