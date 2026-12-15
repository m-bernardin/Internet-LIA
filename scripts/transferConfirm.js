jq=$.noConflict();
jq(function ($) {
    console.log("running");
    if(checkLoginToken()){
        var params=window.location.href.split("?")[1].split("+");
        jq("#fromDetails").html(params[0].split("=")[1].replace("/"," | "));
    }
});