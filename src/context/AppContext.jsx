
// import { createContext, useEffect, useState } from "react";
// import { toast } from "react-toastify";
// import axios from 'axios'
// import { useNavigate } from "react-router-dom";

// export const AppContext = createContext()            //Ye ek empty container banata hai  ,Jisme hum data + functions rakhte hainJo kisi bhi component me access ho sakta hai

// const AppContextProvider = (props) => {
//     const [user, setUser] = useState(null);
//     const [showLogin, setShowLogin] = useState(false);
//     const [token, setToken] = useState(localStorage.getItem('token'))   //Login → token save → refresh → token still there

//     const [credit, setCredit] = useState(false)   //User ke available image credits

//     const backendUrl = import.meta.env.VITE_BACKEND_URL

//     const navigate = useNavigate()
 
//     const loadCreditsData = async () => {              //User + Credits lana
//         try {
//             const {data} = await axios.get(backendUrl + '/api/user/credits', {headers: {token}})

//             if (data.success) {
//                 setCredit(data.credits)
//                 setUser(data.user)
//             }
//         } catch (error) {
//             console.log(error)
//             toast.error(error.message)
//         }
//     }

//     const generateImage = async (prompt) => {
//         try {
//             const {data} = await axios.post(backendUrl + '/api/image/generate-image', {prompt}, {headers: {token}})

//             if (data.success) {
//                 loadCreditsData()
//                 return data.resultImage 
//             }else{
//                 toast.error(data.message)
//                 loadCreditsData()
//                 if (data.creditBalance === 0) {
//                     navigate('/buy')
//                 }
//             }
//         } catch (error) {
//             toast.error(error.message)
//         }
//     }

//     const logout = () => {
//         localStorage.removeItem('token');
//         setToken('')
//         setUser(null)
//     }

//     useEffect(()=> {
//         if (token) {
//             loadCreditsData()
//         }
//     },[token])

//     const value = {
//         user, setUser, showLogin, setShowLogin, backendUrl, token, setToken, credit, setCredit, loadCreditsData, logout, generateImage
//     }

//     return (                                  //Jo bhi component iske andar hai Wo AppContext ka data use kar sakta hai
//         <AppContext.Provider value={value}>
//             {props.children}
//         </AppContext.Provider>
//     )
// }

// export default AppContextProvider





// //“I used React Context API to manage global authentication
// //  state, user credits, and API functions, avoiding prop drilling and 
// // ensuring centralized state management.”






import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from 'axios'
import { useNavigate } from "react-router-dom";

export const AppContext = createContext()            
// Ye ek empty container banata hai, jisme hum data + functions rakhte hain
// Jo kisi bhi component me access ho sakta hai

const AppContextProvider = (props) => {

    const [user, setUser] = useState(null);
    const [showLogin, setShowLogin] = useState(false);

    // Login → token save → refresh → token still there
    const [token, setToken] = useState(localStorage.getItem('token'));

    // User ke available image credits
    const [credit, setCredit] = useState(false);

    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const navigate = useNavigate();

    // =========================
    // USER + CREDITS LOAD
    // =========================
    const loadCreditsData = async () => {              
        try {
            const { data } = await axios.get(
                backendUrl + '/api/user/credits',
                { headers: { token } }
            );

            if (data.success) {
                setCredit(data.credits);
                setUser(data.user);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    };

    // =========================
    // IMAGE GENERATION
    // =========================
    const generateImage = async (prompt) => {
        try {
            const { data } = await axios.post(
                backendUrl + '/api/image/generate-image',
                { prompt },
                { headers: { token } }
            );

            if (data.success) {
                loadCreditsData();
                return data.resultImage;
            } else {
                toast.error(data.message);
                loadCreditsData();

                if (data.creditBalance === 0) {
                    navigate('/buy');
                }
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    // =========================
    // ✅ MOCK PAYMENT (NEW)
    // =========================
    const buyCredits = async (plan) => {
        try {
            const { data } = await axios.post(
                backendUrl + "/api/payment/mock",
                { plan },
                { headers: { token } }
            );

            if (data.success) {
                toast.success("Credits added successfully");
                loadCreditsData();
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    // =========================
    // LOGOUT
    // =========================
    const logout = () => {
        localStorage.removeItem('token');
        setToken('');
        setUser(null);
    };

    // =========================
    // AUTO LOAD USER DATA
    // =========================
    useEffect(() => {
        if (token) {
            loadCreditsData();
        }
    }, [token]);

    // =========================
    // CONTEXT VALUE
    // =========================
    const value = {
        user,
        setUser,
        showLogin,
        setShowLogin,
        backendUrl,
        token,
        setToken,
        credit,
        setCredit,
        loadCreditsData,
        generateImage,
        buyCredits,          // ✅ added here
        logout
    };

    return (                                  
        // Jo bhi component iske andar hai
        // Wo AppContext ka data use kar sakta hai
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    );
};

export default AppContextProvider;


/*
“I used React Context API to manage global authentication state,
user credits, and API functions, avoiding prop drilling and
ensuring centralized state management.”
*/
