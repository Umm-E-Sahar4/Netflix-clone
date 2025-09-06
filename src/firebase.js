
import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyCnQZiY48lGfejcmQtvr0-HXfqZYUjwtVk",
  authDomain: "netflix-f6cbc.firebaseapp.com",
  projectId: "netflix-f6cbc",
  storageBucket: "netflix-f6cbc.firebasestorage.app",
  messagingSenderId: "746610167458",
  appId: "1:746610167458:web:efaa3590e1f791c71d91fb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db= getFirestore(app);

const signup = async (name,email,password)=>{
         try {
            const res=await createUserWithEmailAndPassword(auth,email,password);
            const user = res.user;
            await addDoc(collection(db,"user"),{
                uid:user.uid,
                name,
                authProvider:"local",
                email,
            })
         } catch (error) {
            console.log(error);
            toast.error(error.code.split('/')[1].split('-').join(""));
         }
}
const login = async (email,password)=>{
    try {
        await signInWithEmailAndPassword(auth,email,password);
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(""));
    }
}
const logout =()=>{
    signOut(auth);
}
export{auth,db,login,signup,logout}