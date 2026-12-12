function checkLoginToken(){
    document.cookie="loggedInUser=4444";
    if(!document.cookie.includes("loggedInUser")){ 
        window.location.replace("login.html");
        console.log("returning false");
        return false;
    }
    console.log("returning true");
    return true;
}