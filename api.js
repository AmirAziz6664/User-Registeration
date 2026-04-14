

const firebaseConfig = {
    apiKey: "AIzaSyDxrdI1sQWprya-4zgfMtse4MaScwc3Pvo",
    authDomain: "user-registeration-fd211.firebaseapp.com",
    projectId: "user-registeration-fd211",
    storageBucket: "user-registeration-fd211.firebasestorage.app",
    messagingSenderId: "533913352218",
    appId: "1:533913352218:web:358990c0aaf5d6876739a3"
  };

  // Initialize Firebase
  firebase.initializeApp(firebaseConfig);

  // Initialize Cloud Firestore and get a reference to the service
  let db = firebase.firestore();