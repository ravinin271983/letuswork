import './App.css'
import Header from './features/shared/header'
import { AppRoutes } from './app/router'
import LeftPanel from './features/shared/leftPanel'
import Box from '@mui/material/Box';
import RightPanel from './features/shared/rightPanel';

function App() {
  return (
    <>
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
          <RightPanel />
        </Box>
    </>
  )
}

export default App
