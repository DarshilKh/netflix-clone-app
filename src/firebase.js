import { initializeApp } from "firebase/app";
import { 
    createUserWithEmailAndPassword, 
    getAuth, 
    signInWithEmailAndPassword,
    signOut // CORRECTED: Added the missing import
} from "firebase/auth";
import { 
    addDoc, 
    collection, 
    getFirestore 
} from "firebase/firestore";

// WARNING: In a real application, replace this with environment variables 
// and NEVER commit actual keys publicly.
const firebaseConfig = {
  apiKey: "AIzaSyAvoy8hm0oQNcxcGUGdsYs3ejejYAic7-w",
  authDomain: "netflix-clone-16869.firebaseapp.com",
  projectId: "netflix-clone-16869",
  storageBucket: "netflix-clone-16869.firebasestorage.app",
  messagingSenderId: "491303090534",
  appId: "1:491303090534:web:eeaaa2e6a3d444cdc8f0a7"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
    try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;
        await addDoc(collection(db, "user"), {
            uid: user.uid,
            name,
            authProvider: "local",
            email,
        });
    } catch (error) {

        console.log(error);
        alert(error);
    
    }
}


const login = async (email, password) => {
    try {
        await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
        console.log(error);
        alert(error);
    }
}

const logout = () => {
    signOut(auth);
}


export { auth, db, login, signup, logout };