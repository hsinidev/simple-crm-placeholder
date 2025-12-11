
import { Contact } from '../types';

const CONTACTS_KEY = 'crm_contacts';

export const LocalStorageManager = {
  getContacts: (): Contact[] => {
    try {
      const contactsJson = localStorage.getItem(CONTACTS_KEY);
      if (contactsJson) {
        return JSON.parse(contactsJson);
      }
    } catch (error) {
      console.error('Error parsing contacts from localStorage', error);
    }
    return [];
  },

  saveContacts: (contacts: Contact[]): void => {
    try {
      const contactsJson = JSON.stringify(contacts);
      localStorage.setItem(CONTACTS_KEY, contactsJson);
    } catch (error) {
      console.error('Error saving contacts to localStorage', error);
    }
  },
};
