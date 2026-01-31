import  './UpdateUser.css';
import { useEffect, useState } from 'react';
import { Button } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { Form } from 'react-bootstrap';


//import { Form, useNavigate, useParams } from 'react-router-dom';

const UpdateUser = ()=>{
  const {id}  = useParams();
  const navigate = useNavigate();

  //const PostUser = () => {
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

  useEffect(()=>{
const fetchEmployee  = async () =>{
  try{
    const response = await fetch(`http://localhost:8080/api/employee/${id}`);
    const data = await response.json();
    setFormData(data);
  }catch(error){
    console.error("Error Fetching User:",error.message);
  }
}
fetchEmployee();
  }, [id])

  const handleSubmit = async (e) =>{
    e.preventDefault();
    
    try{ 
      const response  = await fetch(`http://localhost:8080/api/employee/${id}`,{
      method: 'PATCH',
      headers:{
      "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
});
const data = await response.json();
console.log("User Updated:", data);

navigate(`/`)
    }catch(error){
    console.error("Error Updating User:",error.message);
    }
    }
    
    
  return (
    <>
      <div className="center-form">
        <h1>Edit Employee</h1>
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
           Edit Employee
          </Button>
        </Form>
      </div>
    </>
    
  )
} 

export default UpdateUser;

/*
import './UpdateUser.css';
import { useEffect, useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import { useParams } from 'react-router-dom';

const UpdateUser = () => {
  const { id } = useParams();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const response = await fetch(
          `http://localhost:8080/api/employee/${id}`
        );
        const data = await response.json();
        setFormData(data);
      } catch (error) {
        console.error("Error Fetching User:", error);
      }
    };

    fetchEmployee();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await fetch(`http://localhost:8080/api/employee/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      alert("Employee Updated Successfully");
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  return (
    <div className="center-form">
      <h1>Edit Employee</h1>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="name">
          <Form.Control
            type="text"
            name="name"
            placeholder="Enter name"
            value={formData.name}
            onChange={handleInputChange}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="email">
          <Form.Control
            type="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleInputChange}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="phone">
          <Form.Control
            type="text"
            name="phone"
            placeholder="Enter phone"
            value={formData.phone}
            onChange={handleInputChange}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="department">
          <Form.Control
            type="text"
            name="department"
            placeholder="Enter department"
            value={formData.department}
            onChange={handleInputChange}
          />
        </Form.Group>

        <Button variant="primary" type="submit" className="w-100">
          Edit Employee
        </Button>
      </Form>
    </div>
  );
};

export default UpdateUser;
*/