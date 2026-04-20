import './App.css'
import { BrowserRouter } from 'react-router-dom'
import Header from './features/shared/header'
import { AppRoutes } from './app/router'
import LeftPanel from './features/shared/leftPanel'
import Box from '@mui/material/Box';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

function App() {
  return (
    <BrowserRouter>
        <Header />
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            flex: '0 0 100%',
            maxWidth: '100%'
          }}
        >
          <LeftPanel />
          <AppRoutes />
        </Box>
    </BrowserRouter>
  )
}

export default App
