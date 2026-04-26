import Modal from "@mui/material/Modal";
import "./login.css";
import React, { useContext, useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../../app/auth/authContext";

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '1px solid #000',
  boxShadow: 24,
  borderRadius: 2,
  p: 4,
};
const Login = () => {
  const navigate = useNavigate();
  const auth = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<String>('');

  if (!auth) {
    console.log('auth: ', auth);
    return null;
  }

  useEffect(() => {
    console.log('Login rendered');
  });
  useEffect(() => {
    if (auth?.isAuthenticated) {
      setOpen(false);
    }
  }, [auth?.isAuthenticated]);
  const [open, setOpen] = React.useState(true);

  const handleClose = (event, reason: string) => {
    if (reason !== 'backdropClick' && reason !== 'escapeKeyDown') {
      setOpen(false);
    }
  };

  const handleSubmit = async () => {
    try {
      const user = await auth.login({ email, password });

      if (user) {
        setOpen(false);
        setError('');
        navigate('/');
      } else {
        setError('Invalid username or password');
        console.log('User not found.');
      }
    } catch (error) {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="login-container">
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <div>
            <Typography id="modal-modal-title" variant="h6" component="h2">Login</Typography>
          </div>
          <div>
            <Typography id="modal-login-failed" variant="subtitle1" color="error">
              {error}
            </Typography>
          </div>
          <div>
            <TextField fullWidth id="outlined-basic" label="Email" name="email" 
              variant="outlined" margin="normal" sx={{ boxSizing: 'border-box' }} onChange={(e) => setEmail(e.target.value)}/>
          </div>
          <div>
            <TextField fullWidth id="outlined-password-input" label="Password" type="password" name="password" 
              variant="outlined" margin="normal" onChange={(e) => setPassword(e.target.value)}/>
          </div>
          <div>
            <Button variant="contained" type="submit" sx={{ mt: 2 }} onClick={() => handleSubmit()}>
              Sign In
            </Button>
          </div>
        </Box>
      </Modal>
    </div>
  );
};

export default Login;