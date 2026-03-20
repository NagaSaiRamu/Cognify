let signUpBtn=document.querySelector(".signupbtn");
let signIpBtn=document.querySelector(".signinbtn");
let nameField=document.querySelector(".namefield");
let title=document.querySelector(".title");
let underLine=document.querySelector(".underline");
let text=document.querySelector('.text')

signIpBtn.addEventListener("click",()=>{
    nameField.style.maxHeight='0';
    title.innerHTML="Sign In";
    text.innerHTML='Forgot Password '
    signUpBtn.classList.add('disable')
    signIpBtn.classList.remove("disable")
    underLine.style.transform='translateX(35px)'
});

signUpBtn.addEventListener("click",()=>{
    nameField.style.maxHeight='60px';
    title.innerHTML="Sign Up";
    text.innerHTML='Password Suggestions '
    signUpBtn.classList.remove('disable')
    signIpBtn.classList.add("disable")
    underLine.style.transform='translateX(0)'
    
});





let form =document.querySelector('form')
let nameInput=document.getElementById('name')
let emailInput=document.getElementById('email')
let passwordInput=document.getElementById('password')
let errorMsg = document.getElementById('errorMsg');

form.addEventListener('submit',function(e){
    e.preventDefault();

    let name=nameInput.value
    let email=emailInput.value;
    let password=passwordInput.value;

    if(name===""){
        errorMsg.innerHTML='Name is required '
        return;
    }
    if(!email.includes('@')|| !email.includes('.')){
        errorMsg.innerHTML='Enter valid email ';
        return;
    }
    errorMsg.style.color='green'
    errorMsg.innerHTML='Form successfully submited';
    alert('Submitted Successfully')
})