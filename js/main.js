
var signUpEmailInp = document.getElementById('signupemailinput');
var signUpPassInp  = document.getElementById('signuppasswordinput');
var signUpNameInp  = document.getElementById('signupnameinput');

var logInEmailInp  = document.getElementById('loginemailinput');
var logInPassInp   = document.getElementById('loginpasswordinput');

var existBox       = document.getElementById('exist');   
var incorrectBox   = document.getElementById('incorrect');  
var usernameBox    = document.getElementById('username');   


var allUsers;
if (localStorage.getItem('user') === null) {
  allUsers = [];
} else {
  try { allUsers = JSON.parse(localStorage.getItem('user')) || []; }
  catch(e){ allUsers = []; }
}

function saveUsers(){ localStorage.setItem('user', JSON.stringify(allUsers)); }
function toEmail(s){ return (s || '').trim().toLowerCase(); }


function isEmpty() {

  if (!signUpNameInp || !signUpEmailInp || !signUpPassInp) return false;
  if (signUpNameInp.value == "" || signUpEmailInp.value == "" || signUpPassInp.value == "") {
    return false;
  } else {
    return true;
  }
}

function isEmailExist() {
  var email = toEmail(signUpEmailInp.value);
  for (var i = 0; i < allUsers.length; i++) {
    if (toEmail(allUsers[i].email) === email) return true; // exists
  }
  return false; 
}

function clearinput(){
  if (!signUpNameInp) return;
  signUpNameInp.value  = '';
  signUpEmailInp.value = '';
  signUpPassInp.value  = '';
}


function signup(){
  if (isEmpty() == false) {
    if (existBox) existBox.innerHTML = '<span class="text-danger m-3">All inputs are required</span>';
    return false;
  }

  if (isEmailExist()) {
    if (existBox) existBox.innerHTML = '<span class="text-danger m-3">Email already exists</span>';
    return false;
  }

  var newUser = {
    name:  signUpNameInp.value,
    email: signUpEmailInp.value,
    pass:  signUpPassInp.value
  };

  allUsers.push(newUser);
  saveUsers();
  if (existBox) existBox.innerHTML = '<span class="text-success m-3">Success</span>';
  clearinput();
  return true;
}


function isLoginEmpty(){
  if (!logInEmailInp || !logInPassInp) return false;
  if (logInEmailInp.value == "" || logInPassInp.value == "") {
    return false;
  } else {
    return true;
  }
}

function login(){
  if (isLoginEmpty() == false){
    if (incorrectBox) incorrectBox.innerHTML = '<span class="text-danger m-3">All inputs are required</span>';
    return false;
  }

  var email = toEmail(logInEmailInp.value);
  var pass  = logInPassInp.value;

  for (var i = 0; i < allUsers.length; i++){
    var u = allUsers[i];
    if (toEmail(u.email) === email && u.pass === pass){
      localStorage.setItem('sessionUsername', u.name);
      location.href = 'home.html';
      return true;
    }
  }
  if (incorrectBox) incorrectBox.innerHTML = '<span class="p-2 text-danger">Incorrect email or password</span>';
  return false;
}

function initWelcome(){
  var name = localStorage.getItem('sessionUsername');
  if (!name){
    location.href = 'login.html';
    return;
  }
  var usernameEl = document.getElementById('username');
  if (usernameEl){
    usernameEl.textContent = 'Welcome ' + name;
  }
}

function logout(){
  localStorage.removeItem('sessionUsername');
  location.href = 'index.html';
}


