$(document).ready(function(){
    console.log("ran");
    $("#loginForm").on("submit", function (event) {
        event.preventDefault();
        attemptLogin();
    });
});
function attemptLogin(){
    let id=$("#userId").val();
    let username=$("#username").val();
    let password=$("#password").val();
    let url="data/profile_"+id+".json"
    $.ajax({
        method:"POST",
        url:url,
        data:{},
        dataType:"json"
    })
        .done(function(data){
            console.log(data);
            if(data.username==username&&data.password==password){
                console.log("passed");
                document.cookie="loggedInUser="+id;
                window.location.replace("profile.html");
                return true;
            }
            else alert("Login unsuccessful..."); // TODO proper code for this
        })
        .fail(function(jqxhr,status,error){
            alert("Login unsuccessful..."); // TODO proper code for this
            /*
            console.log("**failed");
            console.log("jqxhr: "+jqxhr);
            console.log("status: "+status);
            console.log("error: "+error);
            console.log("id: "+id);
            console.log("username: "+username);
            console.log("password: "+password);
            console.log("url: "+url);
            //*/
        })
    return false;
}
