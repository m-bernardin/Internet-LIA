$(document).ready(function () {
    console.log("ready");
    if(checkLoginToken()){
        var id=document.cookie.split("=")[1];
        var user;
        var request=$.get("data/profile_"+id+".json",
            function (data, textStatus, jqXHR) {
                user=JSON.parse(data);
                $("#welcome").html("Welcome "+user.username+"!");
            }
        );
        
    }
});