$(document).ready(function () {
    console.log("ready");
    if(checkLoginToken()){
        var id=document.cookie.split("=")[1];
        var user;
        var request=$.get("data/profile_"+id+".json",
            function (data, textStatus, jqXHR) {
                user=JSON.parse(data);
                $("#welcome").html("Welcome "+user.username+"!");
                $("#id").html("User id: "+user.user_id);
                $("#currency").html("Currency: "+user.currency);
                for(var i=0;i<user.bank_accounts.length;i++){
                    $("#accountsList").append(`<li><p>${user.bank_accounts[i].bank_account_id} | ${user.bank_accounts[i].account_type} | $BALANCE | <a href="accountDetails.htmlS">Transactions</a></p></li>`);
                }
            }
        );
        
    }
});