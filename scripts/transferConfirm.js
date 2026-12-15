console.log("running something");
const jq=$.noConflict();
jq(function ($) {
    console.log("running");
    if(checkLoginToken()){
        var params=window.location.href.split("?")[1].split("+");
        jq("#fromDetails").html(params[0].split("=")[1].replace("/"," | "));
        jq("#fromBalance").html("$"+params[2].split("=")[1]);
        jq("#toDetails").html(params[2].split("=")[1].replace("/"," | "));
        jq("#toBalance").html("$"+params[3].split("=")[1]);
        jq("#confirmation").html(params[4].split("=")[1]);
    }
});