import { useState } from "react";
import axios from "axios";

const ContactForm = ({ refreshContacts }) => {
  const [form, setForm] = useState({ name: "", phone: "", email: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/api/contacts", form);
      console.log("Contact added:", response.data);
      setForm({ name: "", phone: "", email: "" });
      refreshContacts();
    } catch (error) {
      console.error("Error adding contact:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
      <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
      <button type="submit">Add Contact</button>
    </form>
  );
};

export default ContactForm;
