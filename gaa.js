let firstname=document.getElementById("firstname");
let lastname=document.getElementById("lastname");
let email=document.getElementById("email");
let password=document.getElementById("password");
let btn=document.getElementById("btnsubmit")
let paraError=document.getElementById("paraError");


let s=document.getElementById("firstname")
 
btn.onclick=function(){
    console.log("hi");
    
    if(firstname.value.trim()===""){
        paraError.textContent = "First Must Not be Empty";

    }else if(lastname.value.trim()===""){
        paraError.textContent = "Last Must Not be Empty";
    }else if(email.value.trim()===""){
        paraError.textContent = "Email Must Not be Empty";
    }else if(password.value.trim()===""){
        paraError.textContent = "Password Must Not be Empty";
    }else if(!email.value.endsWith("@gmail.com")){
        paraError.textContent = "Email must ends with @gmail.com";
    }else if(password.value.trim().length < 8){
        paraError.textContent = "Password must be of least 8";
    }else{
        paraError.textContent = "";
        alert("Form Submitted Successfully");
    }
};