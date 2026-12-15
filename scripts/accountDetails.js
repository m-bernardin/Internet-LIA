var allTransactions;
$(document).ready(function(){
    //if(checkLoginToken()){
        var location=window.location.href;
        var params=location.split("?")[1];
        var accountId;
        if(params.split("=")[0]=="id")accountId=params.split("=")[1];
        var url="data/transactions_"+accountId+".json";
        $.ajax({
            method:"POST",
            url:url,
            data:{},
            dataType:"json"
        })
            .done(function(data){
                //if(verifyUser(accountId)){
                    //$("#accountType").text(getAccountType(accountId));
                    $("#accountId").text(accountId);
                    $("#accountBalance").text(calculateBalance(data).toFixed(2));
                    allTransactions=data.transactions.sort();
                    loadTransactions();
                //}
                //else rejectUser();
            });
        $("#startDate").attr("onchange","loadTransactions();");
        $("#endDate").attr("onchange","loadTransactions();");
    //}
});

function loadTransactions(){
    var startDate=$("#startDate").val();
    var endDate=$("#endDate").val();
    if(endDate<startDate)return;
    clearTransactions();
    for(i=0;i<20;++i){
        if((startDate==''||endDate=='')||(allTransactions[i].date<endDate&&allTransactions[i].data>startDate)){
            var transactionRow=$("<tr>");
            var dateCol=$("<td>");
            var descriptionCol=$("<td>");
            var typeCol=$("<td>");
            var amountCol=$("<td>");
            var newBalanceCol=$("<td>");
            transactionRow.append(dateCol);
            transactionRow.append(descriptionCol);
            transactionRow.append(typeCol);
            transactionRow.append(amountCol);
            transactionRow.append(newBalanceCol);
            $("#transfers").append(transactionRow);
        }
    }
}
function clearTransactions(){
    var startDate=$("#startDate").val();
    var endDate=$("#endDate").val();
    $("#transfers").empty();
    var titleRow=$("<tr>");
    var titleCol=$("<td>");
    var titleText=$("<h1>");
    titleText.text(History);
    titleCol.append(titleText);
    titleRow.append(titleCol);
    
    var datePickerCol=$("<td>");
    datePickerCol.attr("colspan","4");
    
    var startDatePicker=$("<input>");
    startDatePicker.attr("type","date");
    startDatePicker.attr("name","startDate");
    startDatePicker.attr("id","startDate");
    startDatePicker.attr("value",startDate);

    var endDatePicker=$("<input>");
    endDatePicker.attr("type","date");
    endDatePicker.attr("name","endDate");
    endDatePicker.attr("id","endDate");
    endDatePicker.attr("value",endDate);
    
    var datePickerText=$("<p>");
    datePickerText.html("Filter from "+startDatePicker+" to "+endDatePicker);
    datePickerCol.append(datePickerText);

    titleRow.append(datePickerCol);
    $("#transfers").append(titleRow);

    var headerRow=$("<tr>");
    var dateCol=$("<th>");
    var descriptionCol=$("<th>");
    var typeCol=$("<th>");
    var amountCol=$("<th>");
    var newBalanceCol=$("<th>");

    headerRow.append(dateCol);
    headerRow.append(descriptionCol);
    headerRow.append(typeCol);
    headerRow.append(amountCol);
    headerRow.append(newBalanceCol);
    
    $("#transfers").append(headerRow);
}
function verifyUser(accountId){
    var url="data/profile_"+getLoggedInUser()+".json";
    $.ajax({
        method:"POST",
        url:url,
        data:{},
        dataType:"json"
    })
        .done(function(data){
            data.bank_accounts.foreach((account)=>{
                if(account.bank_account_id==accountId)return true;
            })
            return false;
        })
        .fail(function(){
            return false;
        });
}
function getAccountType(accountId){
    var url="data/profile_"+getLoggedInUser()+".json";
    $.ajax({
        method:"POST",
        url:url,
        data:{},
        dataType:"json"
    })
        .done(function(data){
            data.bank_accounts.foreach((account)=>{
                if(account.bank_account_id==accountId){
                    if(account.account_type=="chequing")return "Chequing";
                    if(account.account_type=="savings")return "Savings";
                    return "UNKNOWN_ACCOUNT_TYPE";
                }
            })
        .fail(function(){
            return "UNKNOWN_ACCOUNT_TYPE";
        });
        })
}
