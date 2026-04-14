



// Animation for registration form
function goToPage(url) {
    document.body.classList.add("fade-out");

    setTimeout(() => {
        window.location.href = url;
    }, 400); // same as CSS time
}











// This code is for to show and hide password in registration form

function togglePassword() {
    let passwordField = document.getElementById("password");

    if (passwordField.type === "password") {
        passwordField.type = "text";
    } else {
        passwordField.type = "password";
    }
}

// The End of show and hide password code











// This code is for to to register new user with email and password with authentication and also show the sweet alert when registration is successful or failed

let register = () => {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    firebase.auth().createUserWithEmailAndPassword(email, password)
    .then((userCredential) => {
        
        let user = userCredential.user;

        // 📩 Send verification email
        user.sendEmailVerification()
        .then(() => {

            Swal.fire({
                icon: 'success',
                title: 'Verify Your Email',
                text: 'A verification email has been sent. Please verify before login.'
            }).then(() => {

                firebase.auth().signOut(); // logout user
                window.location.href = "login.html";

            });

        });

    })
    
    .catch((error) => {

        Swal.fire({
            icon: 'error',
            title: 'Registration Failed',
            text: error.message
        }); 

    });
}

// let register = () => {

//     let email = document.getElementById("email").value;
//     let password = document.getElementById("password").value;



//     firebase.auth().createUserWithEmailAndPassword(email, password)
//     .then((userCredential) => {
        
//         // Signed in 
//         var user = userCredential.user;

//         // sweet alert('Registered successfull')

//         Swal.fire({
//             icon: 'success',
//             title: 'Registration Successful',
//             text: 'You have been registered successfully!'

//         }).then(() => {
//             window.location.href = "login.html";
//              // this show the Direct login page where the user will login after registration
//         });

//     })
    
//     .catch((error) => {
//         var errorCode = error.code;
//         var errorMessage = error.message;

//         // alert('Please enter valid email Or password')

//         Swal.fire({
//             icon: 'error',
//             title: 'Registration Failed',
//             text: errorMessage
//         }); 

        
//     });
// }

// The end of registration code



















// This code is for to register user via Google authentication and also show the sweet alert when registration is successful or failed

function RegGoogle() {

    var provider = new firebase.auth.GoogleAuthProvider();

    firebase.auth().signInWithPopup(provider)
    .then((result) => {

        var user = result.user;

        // 👇 MAIN CHECK
        if (result.additionalUserInfo.isNewUser) {

            // NEW USER (REGISTERED FIRST TIME)
            Swal.fire({
                icon: 'success',
                title: 'Account Created',
                text: 'Your account has been created successfully!'
            }).then(() => {
                window.location.href = "login.html";
            });

        } else {

            // EXISTING USER
            Swal.fire({
                icon: 'info',
                title: 'Already Registered',
                text: 'You already have an account!'
            }).then(() => {
                window.location.href = "login.html";
            });
        }

    })
    
    .catch((error) => {

        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: error.message
        });

    });
}







