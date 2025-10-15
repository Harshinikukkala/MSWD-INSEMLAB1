const ContactList = ({ contacts }) => {
  return (
    <div>
      <h3>All Contacts</h3>
      <ul>
        {contacts.map((c) => (
          <li key={c._id}>
            {c.name} - {c.phone} - {c.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ContactList;
