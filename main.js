// //   this code is for logout user and also protect the page from unauthorized access
  
//   function logout() {
//             firebase.auth().signOut()
//             .then(() => {
//                 alert("Logged out successfully");
//                 window.location.href = "login.html";
//             });
//         }

//         // 🔐 Protect Page
//         firebase.auth().onAuthStateChanged((user) => {
//             if (!user || !user.emailVerified) {
//                 window.location.href = "login.html";
//             }
//         });












// 🔓 Logout function with SweetAlert
function logout() {
    Swal.fire({
        title: 'Are you sure?',
        text: "You want to logout?",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, Logout'
    }).then((result) => {
        if (result.isConfirmed) {

            firebase.auth().signOut()
            .then(() => {

                Swal.fire({
                    icon: 'success',
                    title: 'Logged Out',
                    text: 'You have been logged out successfully!',
                    timer: 2000,
                    showConfirmButton: false
                });

                setTimeout(() => {
                    window.location.href = "login.html";
                }, 2000);

            });

        }
    });
}


// 🔐 Protect Page with SweetAlert
firebase.auth().onAuthStateChanged((user) => {

    if (!user) {

        Swal.fire({
            icon: 'success',
            title: 'You have been logged out',
            text: 'Enjoy your day!'
        }).then(() => {
            window.location.href = "login.html";
        });

    } 
    else if (!user.emailVerified) {

        Swal.fire({
            icon: 'info',
            title: 'Email Not Verified',
            text: 'Please verify your email first!'
        }).then(() => {
            firebase.auth().signOut();
            window.location.href = "login.html";
        });

    }

});