



function getData(){
    
    let name = document.getElementById("name").value;
    let fatherName = document.getElementById("fatherName").value;
    let age = document.getElementById("age").value;
    let phone = document.getElementById("phone").value;
    let cnic = document.getElementById("cnic").value;
    let address = document.getElementById("address").value;


    if(name == "" || fatherName == "" || age == "" || phone == "" || address == ""){
        // alert("Please fill all the fields");
        Swal.fire({
            icon: 'warning',
            title: 'Missing Fields',
            text: 'Please fill all the fields before submitting.'
        });

    }  else {
       
        let fulldata = db.collection("usersdata").doc()


        let obj = {
          username: name,
          fathername: fatherName,
          age: age,
          phone: phone,
          cnic: cnic,
          address: address
        }


        fulldata.set(obj)
        // alert("Data has been added to the database");
        Swal.fire({
            icon: 'success',
            title: 'Data Added',
            text: 'Your data has been added successfully!'
        });



    }




}


