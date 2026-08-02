import Footer from "./Footer";
import Navbar from "./Navbar";

// import Footer from "./Footer";


export default function AppLayout({

children

}:{

children:React.ReactNode

}){


return (

<>

<Navbar/>

<main>

{children}

</main>


<Footer/>


</>

)

}