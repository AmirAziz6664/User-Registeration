

// Animation for registration form
function goToPage(url) {
    document.body.classList.add("fade-out");

    setTimeout(() => {
        window.location.href = url;
    }, 400);
}




// This code is for to show the password when click on eye icon

function togglePassword() {
    let passwordField = document.getElementById("password");

    if (passwordField.type === "password") {
        passwordField.type = "text";
    } else {
        passwordField.type = "password";
    }
}
// The End 




// This code is for to login the user with email and password with authentication and also show the sweet alert when login is successful or failed

let register = () => {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    firebase.auth().signInWithEmailAndPassword(email, password)
    .then((userCredential) => {

        let user = userCredential.user;

        if (user.emailVerified) {

            Swal.fire({
                icon: 'success',
                title: 'Login Successful',
                text: 'You will be redirected shortly!',
                timer: 2000,
                showConfirmButton: false,
                didClose: () => {
                    window.location.href = "MainPage.html";
                }
            });

        } else {

            Swal.fire({
                icon: 'warning',
                title: 'Email Not Verified',
                text: 'Please verify your email first.'
            });

            firebase.auth().signOut();
        }

    })
    .catch((error) => {

        Swal.fire({
            icon: 'error',
            title: 'Login Failed',
            text: 'Check your email and password.'
        });

    });
}



// email verification code for user forgote password and also show the sweet alert when email sent successfully or failed

let forgotPassword = () => {

    let email = document.getElementById("email").value;

    if (email === "") {
        Swal.fire({
            icon: 'warning',
            title: 'Email Required',
            text: 'Please enter your email first.'
        });
        return;
    }

    firebase.auth().sendPasswordResetEmail(email)
    .then(() => {
        Swal.fire({
            icon: 'success',
            title: 'Reset Email Sent',
            text: 'Check your email to reset your password.'
        });
    })
    .catch((error) => {
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: error.message
        });
    });
}




















// ================= GOOGLE LOGIN (CONTROLLED) =================
 


function loginWithGoogle() {

    var provider = new firebase.auth.GoogleAuthProvider();

    firebase.auth().signInWithPopup(provider)
    .then((result) => {

        switch (result.additionalUserInfo.isNewUser) {

            case false:
                // ✅ USER EXISTS → LOGIN ALLOWED
                Swal.fire({
                    icon: 'success',
                    title: 'Login Successful',
                    text: 'Welcome back!'
                }).then(() => {
                    window.location.href = "MainPage.html";
                });
                break;

            case true:
                // ❌ NEW USER → BLOCK + SIGNOUT
                firebase.auth().signOut();

                Swal.fire({
                    icon: 'error',
                    title: 'Account Not Found',
                    text: 'Your account is not registered. Please sign up first.'
                }).then(() => {
                    window.location.href = "userRegister.html";
                });
                break;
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



