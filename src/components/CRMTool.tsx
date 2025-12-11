
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Contact, Task, ContactStatus } from '../types';
import { LocalStorageManager } from '../utils/LocalStorageManager';
import { SeoArticle } from '../utils/SeoArticle';

const getStatusColor = (status: ContactStatus) => {
  switch (status) {
    case ContactStatus.Active: return 'bg-emerald-500 shadow-emerald-500/50';
    case ContactStatus.Lead: return 'bg-blue-500 shadow-blue-500/50';
    case ContactStatus.Completed: return 'bg-gray-500 shadow-gray-500/50';
    case ContactStatus.OnHold: return 'bg-amber-500 shadow-amber-500/50';
    default: return 'bg-purple-500';
  }
};

const initialContacts: Contact[] = [
    { id: '1', name: 'Innovate Corp', email: 'contact@innovate.com', status: ContactStatus.Active, tasks: [{id: 't1', text: 'Follow up on Q4 proposal', completed: false}]},
    { id: '2', name: 'Data Solutions Ltd', email: 'query@datasolutions.com', status: ContactStatus.Lead, tasks: []},
    { id: '3', name: 'Synergy Group', email: 'partner@synergy.com', status: ContactStatus.OnHold, tasks: [{id: 't2', text: 'Await budget approval', completed: false}]},
    { id: '4', name: 'Quantum Leap Inc', email: 'hello@quantum.com', status: ContactStatus.Active, tasks: [{id: 't3', text: 'Schedule kick-off meeting', completed: false}, {id: 't4', text: 'Onboard team to platform', completed: true}]},
    { id: '5', name: 'Apex Industries', email: 'support@apex.com', status: ContactStatus.Completed, tasks: []},
];

const CRMTool: React.FC = () => {
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [isContactModalOpen, setContactModalOpen] = useState(false);
    const [isTaskModalOpen, setTaskModalOpen] = useState(false);
    const [editingContact, setEditingContact] = useState<Contact | null>(null);
    const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
    const [newTaskText, setNewTaskText] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    
    // SEO Read More State
    const [isSeoExpanded, setIsSeoExpanded] = useState(false);

    useEffect(() => {
        const storedContacts = LocalStorageManager.getContacts();
        if (storedContacts.length > 0) {
            setContacts(storedContacts);
        } else {
            setContacts(initialContacts);
        }
    }, []);

    useEffect(() => {
        if (contacts.length > 0) {
            LocalStorageManager.saveContacts(contacts);
        }
    }, [contacts]);

    const handleOpenContactModal = (contact: Contact | null = null) => {
        setEditingContact(contact);
        setContactModalOpen(true);
    };

    const handleCloseContactModal = () => {
        setContactModalOpen(false);
        setEditingContact(null);
    };
    
    const handleSaveContact = (contactData: Omit<Contact, 'id' | 'tasks'>) => {
        if (editingContact) {
            setContacts(contacts.map(c => c.id === editingContact.id ? { ...c, ...contactData } : c));
        } else {
            const newContact: Contact = {
                id: Date.now().toString(),
                ...contactData,
                tasks: [],
            };
            setContacts([newContact, ...contacts]);
        }
        handleCloseContactModal();
    };
    
    const handleDeleteContact = (contactId: string) => {
        if(window.confirm('Are you sure you want to delete this contact? This action cannot be undone.')) {
            setContacts(contacts.filter(c => c.id !== contactId));
        }
    };
    
    const handleOpenTaskModal = (contact: Contact) => {
        setSelectedContact(contact);
        setTaskModalOpen(true);
    };

    const handleCloseTaskModal = () => {
        setTaskModalOpen(false);
        setSelectedContact(null);
        setNewTaskText('');
    };

    const handleAddTask = () => {
        if (newTaskText.trim() && selectedContact) {
            const newTask: Task = {
                id: Date.now().toString(),
                text: newTaskText.trim(),
                completed: false,
            };
            const updatedContacts = contacts.map(c => 
                c.id === selectedContact.id 
                ? { ...c, tasks: [...c.tasks, newTask] } 
                : c
            );
            setContacts(updatedContacts);
            setSelectedContact(updatedContacts.find(c => c.id === selectedContact.id) || null);
            setNewTaskText('');
        }
    };

    const handleToggleTask = (taskId: string) => {
        if (selectedContact) {
            const updatedTasks = selectedContact.tasks.map(t => 
                t.id === taskId ? { ...t, completed: !t.completed } : t
            );
            const updatedContacts = contacts.map(c => 
                c.id === selectedContact.id ? { ...c, tasks: updatedTasks } : c
            );
            setContacts(updatedContacts);
            setSelectedContact(updatedContacts.find(c => c.id === selectedContact.id) || null);
        }
    };

    const handleDeleteTask = (taskId: string) => {
        if (selectedContact) {
            const updatedTasks = selectedContact.tasks.filter(t => t.id !== taskId);
             const updatedContacts = contacts.map(c => 
                c.id === selectedContact.id ? { ...c, tasks: updatedTasks } : c
            );
            setContacts(updatedContacts);
            setSelectedContact(updatedContacts.find(c => c.id === selectedContact.id) || null);
        }
    };

    const filteredContacts = useMemo(() => 
        contacts.filter(contact => 
            contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            contact.email.toLowerCase().includes(searchTerm.toLowerCase())
        ),
        [contacts, searchTerm]
    );

    return (
        <div className="space-y-8 animate-fadeIn">
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fadeIn { animation: fadeIn 0.5s ease-out; }
            `}</style>
            
            {/* Header Card */}
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-2xl shadow-2xl">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div>
                        <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">Dashboard</h2>
                        <p className="text-indigo-200 mt-2 text-lg">Manage your client relationships effectively.</p>
                    </div>
                    <button onClick={() => handleOpenContactModal()} className="w-full md:w-auto bg-gradient-to-r from-indigo-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 shadow-lg transform hover:-translate-y-1">
                        + Add New Contact
                    </button>
                </div>
                <div className="mt-8 relative">
                    <input
                        type="text"
                        placeholder="Search contacts..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-black/30 border border-white/10 rounded-xl px-5 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all pl-12"
                    />
                    <svg className="w-5 h-5 text-gray-400 absolute left-4 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                </div>
            </div>

            {/* Contacts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredContacts.map(contact => (
                    <div key={contact.id} className="group bg-gray-800/60 backdrop-blur-md border border-white/5 rounded-2xl shadow-xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:bg-gray-800/80 hover:scale-[1.02] hover:shadow-2xl hover:border-indigo-500/30">
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-xl font-bold text-white shadow-inner">
                                    {contact.name.charAt(0)}
                                </div>
                                <span className={`text-xs font-bold px-3 py-1 rounded-full text-white shadow-lg ${getStatusColor(contact.status)}`}>
                                    {contact.status}
                                </span>
                            </div>
                            <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">{contact.name}</h3>
                            <p className="text-gray-400 text-sm mt-1 truncate">{contact.email}</p>
                        </div>
                        <div className="bg-black/20 px-6 py-4 flex justify-between items-center border-t border-white/5">
                             <button onClick={() => handleOpenTaskModal(contact)} className="flex items-center gap-1 text-sm text-indigo-400 hover:text-indigo-300 font-semibold transition-colors">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
                                Tasks ({contact.tasks.filter(t => !t.completed).length})
                            </button>
                            <div className="flex gap-3">
                                <button onClick={() => handleOpenContactModal(contact)} className="text-gray-400 hover:text-white transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                                </button>
                                <button onClick={() => handleDeleteContact(contact.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* SEO Content Section with Read More */}
            <div className="mt-16 bg-gray-900/40 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden">
                <div className={`p-8 transition-all duration-500 ease-in-out ${isSeoExpanded ? 'max-h-[5000px]' : 'max-h-60'} overflow-hidden relative`}>
                    <SeoArticle />
                    
                    {/* Gradient Fade Overlay when collapsed */}
                    {!isSeoExpanded && (
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/50 to-gray-900 pointer-events-none"></div>
                    )}
                </div>
                
                <div className="p-4 bg-black/20 text-center border-t border-white/5">
                    <button 
                        onClick={() => setIsSeoExpanded(!isSeoExpanded)}
                        className="inline-flex items-center gap-2 text-indigo-400 hover:text-white font-semibold transition-colors px-6 py-2 rounded-full hover:bg-white/5"
                    >
                        {isSeoExpanded ? 'Read Less' : 'Read More About CRM Strategies'}
                        <svg 
                            className={`w-4 h-4 transition-transform duration-300 ${isSeoExpanded ? 'rotate-180' : ''}`} 
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                    </button>
                </div>
            </div>

            {/* Contact Modal */}
            {isContactModalOpen && <ContactFormModal contact={editingContact} onSave={handleSaveContact} onClose={handleCloseContactModal} />}
            
            {/* Tasks Modal */}
            {isTaskModalOpen && selectedContact && (
                 <Modal title={`Tasks for ${selectedContact.name}`} onClose={handleCloseTaskModal}>
                    <div className="space-y-6">
                        <div className="flex gap-3">
                            <input
                                type="text"
                                value={newTaskText}
                                onChange={(e) => setNewTaskText(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
                                placeholder="What needs to be done?"
                                className="flex-grow bg-gray-800 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                            />
                            <button onClick={handleAddTask} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-xl transition-colors shadow-lg">
                                Add
                            </button>
                        </div>
                        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                            {selectedContact.tasks.length > 0 ? selectedContact.tasks.map(task => (
                                <div key={task.id} className="group flex items-center justify-between bg-gray-700/50 hover:bg-gray-700 p-4 rounded-xl transition-all border border-transparent hover:border-gray-500">
                                    <div className="flex items-center gap-3 overflow-hidden">
                                        <button 
                                            onClick={() => handleToggleTask(task.id)}
                                            className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${task.completed ? 'bg-green-500 border-green-500' : 'border-gray-400 hover:border-white'}`}
                                        >
                                            {task.completed && <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>}
                                        </button>
                                        <span 
                                            onClick={() => handleToggleTask(task.id)}
                                            className={`cursor-pointer truncate select-none ${task.completed ? 'line-through text-gray-500' : 'text-gray-200'}`}
                                        >
                                            {task.text}
                                        </span>
                                    </div>
                                    <button onClick={() => handleDeleteTask(task.id)} className="text-gray-500 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                    </button>
                                </div>
                            )) : (
                                <div className="text-center py-10">
                                    <div className="inline-block p-4 rounded-full bg-gray-800 mb-3 text-gray-600">
                                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
                                    </div>
                                    <p className="text-gray-500">No tasks yet. Add one to get started!</p>
                                </div>
                            )}
                        </div>
                    </div>
                 </Modal>
            )}
        </div>
    );
};

// Sub-component for the modal form
interface ContactFormModalProps {
    contact: Contact | null;
    onSave: (contactData: Omit<Contact, 'id' | 'tasks'>) => void;
    onClose: () => void;
}

const ContactFormModal: React.FC<ContactFormModalProps> = ({ contact, onSave, onClose }) => {
    const [name, setName] = useState(contact?.name || '');
    const [email, setEmail] = useState(contact?.email || '');
    const [status, setStatus] = useState<ContactStatus>(contact?.status || ContactStatus.Lead);
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name && email) {
            onSave({ name, email, status });
        }
    };

    return (
        <Modal title={contact ? 'Edit Contact' : 'Add New Contact'} onClose={onClose}>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-1">Company / Client Name</label>
                    <input id="name" type="text" value={name} onChange={e => setName(e.target.value)} required className="block w-full bg-gray-800 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"/>
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
                    <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required className="block w-full bg-gray-800 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"/>
                </div>
                <div>
                    <label htmlFor="status" className="block text-sm font-medium text-gray-400 mb-1">Current Status</label>
                    <div className="relative">
                        <select id="status" value={status} onChange={e => setStatus(e.target.value as ContactStatus)} className="block w-full bg-gray-800 border border-gray-600 rounded-xl px-4 py-3 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all">
                            {Object.values(ContactStatus).map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                    </div>
                </div>
                <div className="flex justify-end gap-3 pt-4">
                    <button type="button" onClick={onClose} className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-2.5 px-6 rounded-xl transition-colors">Cancel</button>
                    <button type="submit" className="bg-gradient-to-r from-indigo-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-bold py-2.5 px-6 rounded-xl transition-all shadow-lg transform hover:-translate-y-0.5">Save Contact</button>
                </div>
            </form>
        </Modal>
    );
};

// Generic Modal Component
interface ModalProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}
const Modal: React.FC<ModalProps> = ({ title, onClose, children }) => {
    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-center z-50 animate-fadeIn" onClick={onClose}>
            <div className="bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl w-11/12 md:w-1/2 lg:w-1/3 max-h-[90vh] flex flex-col transform transition-all scale-100" onClick={e => e.stopPropagation()}>
                <header className="flex justify-between items-center p-6 border-b border-gray-800">
                    <h2 className="text-2xl font-bold text-white">{title}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors">&times;</button>
                </header>
                <main className="p-6 overflow-y-auto custom-scrollbar">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default CRMTool;
