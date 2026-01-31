import { useState } from "react";
import "./PostUser.css";
import Form from "react-bootstrap/Form"
import Button from "react-bootstrap/Button"
import { useNavigate } from "react-router-dom";



const PostUser = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const navigate = useNavigate();

  const handleSubmit=async (e) =>{
    e.preventDefault();

     console.log(formData);
  
     try{
      const response = await fetch("http://localhost:8080/api/employee",{
        method : "POST",
        headers : {"Content-Type": "application/json"},
        body : JSON.stringify(formData)
      });
      const data = await response.json();
      console.log("Employee Created:",data);
      navigate("/")
     }catch(error){
      console.log("Error Craeting Employee:",error.message)
     }
    }

  return (
    <>
      <div className="center-form">
        <h1>Post New Employee</h1>
        <Form onSubmit={handleSubmit}>
          <Form.Group controlId="formBasicName">
            <Form.Control
              type="text"
              name="name"
              placeholder="Enter name"
              value={formData.name}
              onChange={handleInputChange}
            />
          </Form.Group>

          <Form.Group controlId="formBasicName">
            <Form.Control
              type="email"
              name="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleInputChange}
            />
          </Form.Group>
          <Form.Group controlId="formBasicName">
            <Form.Control
              type="text"
              name="phone"
              placeholder="Enter phone"
              value={formData.phone}
              onChange={handleInputChange}
            />
          </Form.Group>
          <Form.Group controlId="formBasicName">
            <Form.Control
              type="text"
              name="department"
              placeholder="Enter department"
              value={formData.department}
              onChange={handleInputChange}
            />
          </Form.Group>
          <Button variant = "primary" type="submit" className="w-100"> 
            Post Employee
          </Button>
        </Form>
      </div>
    </>
  );
};
export default PostUser;
/*


// Importing React hook to manage component state
import { useState } from "react";

// Importing CSS file for styling this component
import "./PostUser.css";

// Importing Bootstrap Form and Button components
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

// Importing useNavigate hook for redirecting user after successful form submission
import { useNavigate } from "react-router-dom";

const PostUser = () => {
  // Initializing form state with empty values for each input field
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
  });

  // Function to update formData whenever user types in any input field
  const handleInputChange = (event) => {
    const { name, value } = event.target;  // Getting field name & value

    // Updating the formData state dynamically based on field name
    setFormData({
      ...formData,     // Keep old values
      [name]: value,   // Update only the changed field
    });
  };

  // Creating navigate function to redirect user after submission
  const navigate = useNavigate();

  // Handling form submission (async because we use API call)
  const handleSubmit = async (e) => {
    e.preventDefault();  // Prevent page from reloading

    console.log(formData); // Debug: print form data

    try {
      // Sending POST request to backend API
      const response = await fetch("http://localhost:8080/api/employee", {
        method: "POST", // HTTP method
        headers: { "Content-Type": "application/json" }, // Sending JSON
        body: JSON.stringify(formData), // Convert JS object → JSON string
      });

      // Convert server response to JSON
      const data = await response.json();

      console.log("Employee Created:", data);

      // Redirect user back to home/dashboard after success
      navigate("/");
    } catch (error) {
      // Any error during API call will be caught here
      console.log("Error Creating Employee:", error.message);
    }
  };

  return (
    <>
      <div className="center-form">
       
      // Page heading 
        <h1>Post New Employee</h1>

        // Form with submit handler 
        <Form onSubmit={handleSubmit}>

          // Name Field 
          <Form.Group controlId="formName">
            <Form.Control
              type="text"
              name="name"
              placeholder="Enter name"
              value={formData.name}        // binding value to state
              onChange={handleInputChange} // update state on typing
            />
          </Form.Group>

          // Email Field 
          <Form.Group controlId="formEmail">
            <Form.Control
              type="email"
              name="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleInputChange}
            />
          </Form.Group>

          // Phone Field 
          <Form.Group controlId="formPhone">
            <Form.Control
              type="text"
              name="phone"
              placeholder="Enter phone"
              value={formData.phone}
              onChange={handleInputChange}
            />
          </Form.Group>

          // Department Field 
          <Form.Group controlId="formDepartment">
            <Form.Control
              type="text"
              name="department"
              placeholder="Enter department"
              value={formData.department}
              onChange={handleInputChange}
            />
          </Form.Group>

          // Submit Button 
          <Button variant="primary" type="submit" className="w-100">
            Post Employee
          </Button>
        </Form>
      </div>
    </>
  );
};

// Exporting component so it can be used in App.js
export default PostUser;


*/