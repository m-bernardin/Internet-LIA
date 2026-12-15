jq=$.noConflict();
jq(function ($) {
    console.log("ready");
    if(checkLoginToken()){
        var id=document.cookie.split("=")[1];
        var user;
        jq.get("data/profile_"+id+".json",
            function (data, textStatus, jqXHR) {
                user=JSON.parse(data);
                jq("#welcome").html("Welcome "+user.username+"!");
                jq("#id").html("User id: "+user.user_id);
                jq("#currency").html("Currency: "+user.currency);
                for(var i=0;i<user.bank_accounts.length;i++){
                    var account=user.bank_accounts[i];
                    jq.ajax({
                        type: "POST",
                        url: `data/transactions_${account.bank_account_id}.json`,
                        data: account,
                        async:false,
                        success: function (response) {
                            response=JSON.parse(response);
                            var balance=response.opening_balance;
                            for(var j=0;j<response.transactions.length;j++){
                                if(response.transactions[j].transaction_type=="withdrawal")balance-=response.transactions[j].amount;
                                else balance+=response.transactions[j].amount;
                            }
                            jq("#accountsList").append(`<li><p>${account.bank_account_id} | ${account.account_type} | $ ${balance.toFixed(2)} | <a href="accountDetails.html?id=${account.bank_account_id}">Transactions</a></p></li>`);
                        }
                    });
                }
            }
        );
        
    }
});
