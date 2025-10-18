import { LockOutlined } from "@mui/icons-material";
import { Avatar, Box, Button, CircularProgress, Container, Paper, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import requests from "../../api/apiClient";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "./accountSlice";

export default function RegisterPage() {
    const navigate = useNavigate();
    const dispatch = useDispatch()
    const {status} = useSelector((state)=>state.account)

const {register,handleSubmit,formState:{errors,isValid},} = useForm( {
    defaultValues: {
        username:"",
        email:"",
        password:""
    }
} );

function handleForm(data) {
dispatch(registerUser(data))
}
console.log(errors)

    return(
        <Container maxWidth="xs">
          <Paper sx={{padding:2 }} elevation={3}>
            <Avatar sx={{mx:"auto", mb:2, color:"secondary.main"}}>
                <LockOutlined/>
            </Avatar>
            <Typography component="h1" variant="h5" sx={{textAlign:"center" ,mb:2}}>Register</Typography>
            <Box onSubmit={handleSubmit(handleForm)} component="form" sx={{mb:2}}>
                <TextField {...register("username",{required:"Kullanıcı Adı Zorunludur",minLength:{value:6,message:"şifre min. 6 karakter olmalıdır."}})} name="username"  label="Enter username" size="small" fullWidth noValidate autoFocus sx={{mb:2}} error={!!errors.username}  helperText={errors.username?.message} />
                 <TextField {...register("email",{required:"email Zorunludur",minLength:{value:6,message:"email min. 6 karakter olmalıdır."}})} name="email"  label="Enter email" size="small" fullWidth noValidate  sx={{mb:2}} error={!!errors.email}  helperText={errors.email?.message} />
                <TextField {...register("password",{required:"Şifre Girilmesi Zorunludur",minLength:{value:3,message:"şifre min. 3 karakter olmalıdır."}})}  type="password" name="password" label="Enter password" size="small" fullWidth noValidate  sx={{mb:2}}  error={!!errors.password} helperText={errors.password?.message} />
                <Button type="submit" variant="contained" fullWidth sx={{mt:2}} disabled={!isValid} color="secondary">{status ==="pending" ? <CircularProgress size="25px" /> : "Submit"}</Button>
            </Box>
          </Paper>
        </Container>
    )
}

