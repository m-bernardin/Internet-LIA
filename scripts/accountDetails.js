var allTransactions;
var balanceHistory;
var currency;
$(document).ready(function(){
    if(checkLoginToken()){
        var params=new URLSearchParams(window.location.search);
        var accountId=params.get("id");
        var url="data/transactions_"+accountId+".json";
        $.ajax({
            method:"POST",
            url:url,
            data:{},
            dataType:"json"
        })
            .done(async function(data){
                if(await verifyUser(accountId)){
                    currency=data.currency;
                    $("#accountInfo").text(await getAccountType(accountId)+" account (#"+accountId+")");
                    $("#accountBalance").text(formatCurrency(calculateBalance(data)));
                    allTransactions=data.transactions.sort((a,b)=>new Date(b.transaction_date)-new Date(a.transaction_date));
                    calculateBalanceHistory(data);
                    clearTransactions();
                    loadTransactions();
                }
                else rejectUser();
            });
        $("#transfers").on("change","#startDate, #endDate",loadTransactions);
        $("#transferLink").attr("href","./transfer.html?accountId="+accountId);
    }
});
function loadTransactions(){
    var startDate=$("#startDate").val();
    var endDate=$("#endDate").val();
    if(startDate!=''&&endDate!=''&&endDate<startDate)return;
    clearTransactions();
    let displayed=0;
    for(let i=0;i<allTransactions.length&&displayed<20;++i){
        let transaction=allTransactions[i];
        if((startDate==''||transaction.transaction_date>=startDate)&&(endDate==''||transaction.transaction_date<=endDate)){
            var transactionRow=$("<tr>");
            var amountCol;
            if(transaction.transaction_type=="withdrawal")amountCol=$("<td>").text("("+formatCurrency(transaction.amount)+")");
            else amountCol=$("<td>").text(formatCurrency(transaction.amount));
            transactionRow.append(
                $("<td>").text(transaction.transaction_date),
                $("<td>").text(transaction.description),
                $("<td>").text(transaction.transaction_type),
                amountCol,
                $("<td>").text(formatCurrency(balanceHistory[i]))
            );
            $("#transfers").append(transactionRow);
            displayed++;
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
    titleText.text("History");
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
    datePickerText.append("Filter from ");
    datePickerText.append(startDatePicker);
    datePickerText.append(" to ");
    datePickerText.append(endDatePicker);
    datePickerCol.append(datePickerText);

    titleRow.append(datePickerCol);
    $("#transfers").append(titleRow);

    var headerRow=$("<tr>");
    var dateCol=$("<th>").text("Date");
    var descriptionCol=$("<th>").text("Description");
    var typeCol=$("<th>").text("Type");
    var amountCol=$("<th>").text("Amount");
    var newBalanceCol=$("<th>").text("Balance");

    headerRow.append(dateCol);
    headerRow.append(descriptionCol);
    headerRow.append(typeCol);
    headerRow.append(amountCol);
    headerRow.append(newBalanceCol);
    
    $("#transfers").append(headerRow);
}
async function verifyUser(accountId){
    try{
        var url="data/profile_"+getLoggedInUser()+".json";
        var data=await $.getJSON(url);
        return data.bank_accounts.some(account=>account.bank_account_id==accountId);
    }catch(error){
        return false;
    }
}
async function getAccountType(accountId){
    try{
        var url="data/profile_"+getLoggedInUser()+".json";
        var data=await $.getJSON(url);
        var account=data.bank_accounts.find(account=>account.bank_account_id==accountId);
        if(!account)return "UNKNOWN_ACCOUNT_TYPE";
        if(account.account_type=="chequing")return "Chequing";
        if(account.account_type=="savings")return "Savings";
        return "UNKNOWN_ACCOUNT_TYPE";
    }catch(error){
        return "UNKNOWN_ACCOUNT_TYPE";
    }
}
function calculateBalanceHistory(account){
    balanceHistory=[];
    var balance=calculateBalance(account);
    for(var i=account.transactions.length-1;i>=0;i--){
        balanceHistory[i]=balance;
        if(account.transactions[i].transaction_type=="withdrawal")balance+=Number(account.transactions[i].amount);
        else balance-=Number(account.transactions[i].amount);
    }
}
function formatCurrency(num){
    return new Intl.NumberFormat("en-CA",{
        style:"currency",
        currency:currency
    }).format(num)
}
