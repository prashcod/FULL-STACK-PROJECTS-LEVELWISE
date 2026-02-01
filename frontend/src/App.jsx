import { useEffect, useState } from 'react';
import ContactList from './ContactList';
import ContactForm from './ContactForm';
import './App.css';

function App() {
  const[contacts , setContacts] = useState([]);
  const[isModelOpen , setIsModelOpen] = useState(false);
  const[currentContact , setCurrentContact]= useState({});


   useEffect(() => {
        fetchContacts()
  }, [])

  // for fetching the data from the backend from GET request : 
  const fetchContacts = async () => {
    const response = await fetch("http://127.0.0.1:5000/contacts");
    const data = await response.json();
    setContacts(data.contacts);
    console.log(data.contacts) //for checking tho 
  };

  // Function for ismodel OPEN OR CLOSE FIRST CLOSE 
  const closeModel = () => { 
       setIsModelOpen(false);
       setCurrentContact({})
  }
  //FOR OPENING MODEL WHEN CREATING 
  const opencreateModel = () => { 
      if(!isModelOpen) setIsModelOpen(true);
  }

  // FOR UPDATING MODEL WHILE UPDATING 
  const openeditModel = (contact) => { 
      if(isModelOpen) return 
      setCurrentContact(contact);
      setIsModelOpen(true)

  }

  //WHAT'S HAPPENING WHEN YOU ARE UPDATING 
  const onUpdate = () =>{ 
      closeModel() 
      fetchContacts()
  }

  return (
    <>
       <ContactList contacts={contacts}  updateContact={openeditModel} updateCallback={onUpdate}/> 
       <button onClick={opencreateModel}>Create New Contact</button>
       { 
          isModelOpen && <div className='model'> 
                <div className='model-content'>
                       <span className='closemodel' onClick={closeModel}>&times;</span>

                        <ContactForm  existingContact={currentContact} updateCallback={onUpdate}/> 
                </div>

          </div>
       }
       
    </>
  )
}

export default App
