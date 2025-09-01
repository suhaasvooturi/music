// 🔑 Firebase config (replace with your project keys from Firebase console)
const firebaseConfig = {
  apiKey: "AIzaSyBmHqN54qEQT66YviS64tyMPkvT8F-HDz0",
  authDomain: "music-78eb1.firebaseapp.com",
  projectId: "music-78eb1",
  storageBucket: "music-78eb1.firebasestorage.app",
  messagingSenderId: "871650872466",
  appId: "1:871650872466:web:c1b66fa6df91417f742a4b"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

function googleLogin() {
  const provider = new firebase.auth.GoogleAuthProvider();
  auth.signInWithPopup(provider).then(res => {
    window.location.href = "music.html"; // redirect
  }).catch(err => alert(err.message));
}


function emailSignUp() {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;
  auth.createUserWithEmailAndPassword(email, pass)
    .then(() => window.location.href = "music.html")
    .catch(err => alert(err.message));
}
function emailSignIn() {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;
  auth.signInWithEmailAndPassword(email, pass)
    .then(() => window.location.href = "music.html")
    .catch(err => alert(err.message));
}
auth.onAuthStateChanged(user => {
  if (user && window.location.pathname.includes("index.html")) {
    window.location.href = "music.html";
  }
}); 

