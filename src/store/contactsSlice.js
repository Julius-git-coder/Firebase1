import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { db } from '../firebase';
import { collection, getDocs, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';

const contactsCollection = collection(db, 'contacts');

export const fetchContacts = createAsyncThunk('contacts/fetchContacts', async () => {
    const querySnapshot = await getDocs(contactsCollection);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
});

export const addContact = createAsyncThunk('contacts/addContact', async (contact) => {
    const docRef = await addDoc(contactsCollection, contact);
    return { id: docRef.id, ...contact };
});

export const removeContact = createAsyncThunk('contacts/removeContact', async (id) => {
    await deleteDoc(doc(db, 'contacts', id));
    return id;
});

const contactsSlice = createSlice({
    name: 'contacts',
    initialState: {
        items: [],
        status: 'idle',
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchContacts.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = action.payload;
            })
            .addCase(addContact.fulfilled, (state, action) => {
                state.items.push(action.payload);
            })
            .addCase(removeContact.fulfilled, (state, action) => {
                state.items = state.items.filter(contact => contact.id !== action.payload);
            });
    },
});

export default contactsSlice.reducer;
