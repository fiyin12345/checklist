const firebaseConfig = {
  apiKey: "AIzaSyDTEb92SNDf3Pfk9G_O0iYZnzfgmEBXQIM",
  authDomain: "daily-checklist-3d311.firebaseapp.com",
  databaseURL: "https://daily-checklist-3d311-default-rtdb.firebaseio.com",
  projectId: "daily-checklist-3d311",
  storageBucket: "daily-checklist-3d311.firebasestorage.app",
  messagingSenderId: "448151220684",
  appId: "1:448151220684:web:b1d3f45927616f3b54ed69"
};
firebase.initializeApp(firebaseConfig);

function add() {
    item = document.getElementById("answer").value
    firebase.database().ref("/").child(item).update({
      purpose : "adding item"
    })
    getdata()
    document.getElementById("answer").value = ""
  }

getdata()
 
function getdata() {
  firebase.database().ref("/").on('value', function(snapshot){
    document.getElementById("output").innerHTML = "";
    snapshot.forEach(function(childSnapshot){
      childKey = childSnapshot.key;
      item = childKey;
      row = "<div>#" + item + "</div><hr>";
      document.getElementById("output").innerHTML += row;
    })
  })
}

function del() {
  rem = document.getElementById("answer").value;
  firebase.database().ref("/").child(rem).remove();
  document.getElementById("answer").value = ""
}