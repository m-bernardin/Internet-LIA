jq=$.noConflict();
jq(function ($) {
    console.log("ready");
    if(checkLoginToken()){
        var id=document.cookie.split("=")[1];
        var user;
        var request=$.get("data/profile_"+id+".json",
            function (data, textStatus, jqXHR) {
                user=JSON.parse(data);
                for(var i=0;i<user.bank_accounts.length;i++){
                    var option=`<option value="${user.bank_accounts[i].bank_account_id}/${user.bank_accounts[i].account_type}">${user.bank_accounts[i].bank_account_id} | ${user.bank_accounts[i].account_type}</option>`;
                    $("#accountFrom").append(option);
                    $("#accountTo").append(option);
                }
            }
        );
        $("#submit").click(function(){
            var accountFrom=$("#accountFrom").val();
            var accountTo=$("#accountTo").val();
            var confirmation=Math.floor((Math.random()+1000)*1000);
            window.location.href = `transferConfirm.html?from=${accountFrom}+to=${accountTo}+code=${confirmation}`
        })
    }
});