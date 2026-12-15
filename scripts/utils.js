function checkLoginToken(){
//*
    //document.cookie="loggedInUser=4444";
//*/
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
var User=function(id){
    this.user_id=id;
    this.username="$USERNAME";
    this.account_status="$ACCOUNT_STATUS";
    this.currency="$CURRENCY";
    this.bank_accounts=new Array();
    $.ajax({
        method:"POST",
        url:"data/profile_"+id+".json",
        data:{},
        datatype:"json"
    })
        .done(function(data){
            this.username=data.username;
            this.account_status=data.account_status;
            this.currency=data.currency;
            data.bank_accounts.foreach((account,index)=>{
                /*this.bank_accounts.push({
                    account.bank_account_id,
                    data.account_type,
                    data.currency
                });*/
            });
        })
        .fail(function(){
            // TODO proper hanlding
            console.log("failed to find account with id: "+id);
        });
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
