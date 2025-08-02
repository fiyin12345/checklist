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
    console.log(item)
}