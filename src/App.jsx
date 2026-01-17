import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchContacts, addContact, removeContact } from './store/contactsSlice';

function App() {
    const dispatch = useDispatch();
    const { items: contacts, status } = useSelector((state) => state.contacts);
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');

    useEffect(() => {
        dispatch(fetchContacts());
    }, [dispatch]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name && phone) {
            dispatch(addContact({ name, phone }));
            setName('');
            setPhone('');
        }
    };

    return (
        <div className="app-container">
            <header>
                <h1>Contacts App</h1>
                <p>Premium Contact Management</p>
            </header>

            <form className="contact-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Phone Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                />
                <button type="submit" className="btn btn-primary">Add Contact</button>
            </form>

            <div className="contact-list">
                {status === 'loading' && <p>Loading contacts...</p>}
                {contacts.map((contact) => (
                    <div key={contact.id} className="contact-card">
                        <div className="contact-info">
                            <h3>{contact.name}</h3>
                            <p>{contact.phone}</p>
                        </div>
                        <button
                            className="btn btn-delete"
                            onClick={() => dispatch(removeContact(contact.id))}
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;
