import { useState, useEffect } from "react";
import axios from "axios";
import Timer from "./Timer";
import ContactForm from "./ContactForm";
import ContactList from "./ContactList";

function App() {
  const [contacts, setContacts] = useState([]);

  const fetchContacts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/contacts");
      console.log("Fetched contacts:", res.data);
      setContacts(res.data);
    } catch (error) {
      console.error("Error fetching contacts:", error);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <div className="App">
      <h1>Contact Manager</h1>
      <Timer />
      <ContactForm refreshContacts={fetchContacts} />
      <ContactList contacts={contacts} />
    </div>
  );
}

export default App;
