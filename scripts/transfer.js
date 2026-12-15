jq=$.noConflict();
jq(function ($) {
    console.log("readey");
    if(checkLoginToken()){
        var id=document.cookie.split("=")[1];
        var user;
        console.log("made it");
    }
});