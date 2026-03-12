console.log("hii ikys working")
const firebaseConfig = {
  apiKey: "AIzaSyAONwJtlEIBoh5bB6PCJIfZr87IiLZ5ln0",
  authDomain: "trial3-b7615.firebaseapp.com",
  
  projectId: "trial3-b7615",
  storageBucket: "trial3-b7615.firebasestorage.app",
  messagingSenderId: "940779044587",
  appId: "1:940779044587:web:ad4c0d500e0154768188ae",
  measurementId: "G-2Z5S8B4SBT"
};

firebase.initializeApp(firebaseConfig);

const database = firebase.database()







function get(){
    var username = document.getElementById("username").value
    var user_ref = database.ref("users/" + username)
    user_ref.on('value',function(
           snapshot 
    ){
        var data = snapshot.val()
        alert(data.email)
        alert(data.password)
        alert(Number(data.email)+Number(data.password))

    })      

}


