var allTransactions;
$(document).ready(function(){
    if(checkLoginToken()){
        // TODO code to get account
        $.ajax({
            method:"POST",
            url:url,
            data:{},
            dataType:"json"
        })
            .done(function(data){
                // TODO logic to verify user
                // TODO logic to get account type
                $("#accountType").text()="";
                $("#accountId").text()=data.bank_account_id;
                $("#accountBalance").text()=calculateBalance(data);
                allTransactions=data.transactions.sort();
                loadTransactions();
            });
    }
});

function loadTransactions(startDate='',endDate=''){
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
    $("#transfers").clear();
    var titleRow=$("<tr>");
    var titleCol=$("<td>");
    var titleText=$("<h1>");
    titleText.text()=History;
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
