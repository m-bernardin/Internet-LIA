jq=$.noConflict();
jq(function ($) {
    var params=new URLSearchParams(window.location.search);
    var defaultId=params.get("accountId");
    if(checkLoginToken()){
        var id=document.cookie.split("=")[1];
        var user;
        jq.get("data/profile_"+id+".json",
            function (data, textStatus, jqXHR) {
                user=JSON.parse(data);
                for(var i=0;i<user.bank_accounts.length;i++){
                    if(defaultId==null||defaultId!=user.bank_accounts[i].bank_account_id) var option=`<option value="${user.bank_accounts[i].bank_account_id}/${user.bank_accounts[i].account_type}">${user.bank_accounts[i].bank_account_id} | ${user.bank_accounts[i].account_type}</option>`;
                    else var option=`<option value="${user.bank_accounts[i].bank_account_id}/${user.bank_accounts[i].account_type}" selected>${user.bank_accounts[i].bank_account_id} | ${user.bank_accounts[i].account_type}</option>`;
                    jq("#accountFrom").append(option);
                    jq("#accountTo").append(option);
                }
            }
        );
        $("#submit").click(function(){
            var accountFrom=jq("#accountFrom").val();
            var accountTo=jq("#accountTo").val();
            var amount=jq("#amountBox").val();
            if(accountFrom!=accountTo){
                var confirmation=Math.floor((Math.random()+1000)*1000);
                jq.get("data/transactions_"+accountFrom.split("/")[0]+".json",
                function (data) {
                    var from=JSON.parse(data);
                    var fromBalance=calculateBalance(from)-amount;
                    jq.get("data/transactions_"+accountTo.split("/")[0]+".json",function (data2) {
                        var to=JSON.parse(data2);
                        var toBalance=Number(calculateBalance(to)+amount);
                        window.location.href = `transferConfirm.html?from=${accountFrom}+fromBalance=${fromBalance.toFixed(2)}+to=${accountTo}+toBalance=${toBalance.toFixed(2)}+code=${confirmation}`
                    });
            })
        }
    })
}   
});