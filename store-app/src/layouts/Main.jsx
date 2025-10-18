import { AppBar, Container } from "@mui/material";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import { ToastContainer } from "react-toastify";

export default function MainLayout() {
    return(
        <>
           <ToastContainer position="top-right" hideProgressBar theme="colored" />
          <Navbar/>
           <Container sx={{mt:3}}>
            <Outlet /> 
           </Container>
        </>
      
    )
}