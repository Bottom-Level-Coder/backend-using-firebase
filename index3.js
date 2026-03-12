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

function save(){
    var email = document.getElementById("email").value 
    var password = document.getElementById("password").value
    var username = document.getElementById("username").value
    var favorite_food = document.getElementById("favorite_food").value

    database.ref("users/" + username).set({

        email: email,
        password: password,
        username: username,
        favorite_food: favorite_food
    })
    alert("saved the data in database")

}


function update (){
     var email = document.getElementById("email").value 
    var password = document.getElementById("password").value
    var username = document.getElementById("username").value
   // var favorite_food = document.getElementById("favorite_food").value
    var updates = {
        email:email,
        password:password
        

    }
    database.ref("users/" + username).update(updates)
    alert("Data has been updated")

}





function remove(){
    var username = document.getElementById("username").value
     database.ref("users/" + username).remove()
     alert("Deleted the data")

}
