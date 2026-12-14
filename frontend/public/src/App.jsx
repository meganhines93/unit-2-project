import { Routes, Route, useNavigate } from 'react-router';
import Home from './components/pages/HomePage'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Menu from './components/pages/CafeMenu'
import Events from './components/pages/CafeEvents'
import MeetTheCats from './components/pages/MeetTheCats'
import CatDetails from './components/pages/CatDetails'
import ErrorPage from './components/pages/ErrorPage';
import { useState } from 'react';
import StaffLogin from '../../admin/StaffLogin';
import StaffHomePage from '../../admin/StaffHomePage';
import ManageCats from '../../admin/Cats/ManageCats';
import AdoptionApplications from '../../admin/AdoptionApplications';
import ManageEvents from '../../admin/Events/ManageEvents';
import VolunteerApplications from '../../admin/VolunteerApplications';
import EventReservations from '../../admin/EventReservations';
import ManageCafe from '../../admin/Cafe/ManageCafe';
import AddEventForm from '../../admin/Events/AddEventForm';
import AddCatForm from '../../admin/Cats/AddCatForm';
import AddCafeItemForm from '../../admin/Cafe/AddCafeItemForm';
import StaffHeader from '../../admin/StaffLayout/StaffHeader';

function App() {

  const navigate = useNavigate();
  const [isStaff, setIsStaff] = useState(false);
  const [showStaffView, setShowStaffView] = useState(false);

  const goToPublicSite = () => {
    setShowStaffView(false);
    navigate('/');
  };

  const goToStaffDashboard = () => {
    setShowStaffView(true);
    navigate('/staff');
  };

  const handleLogout = () => {
      setIsStaff(false);
      setShowStaffView(false);
      navigate('/');
  };

  if (isStaff && showStaffView) {
    return (
      <>
      <StaffHeader isStaff={isStaff} goToPublicSite={goToPublicSite} handleLogout={handleLogout}/>
        <Routes>
            <Route path="/staff" element={<StaffHomePage exitStaffView={() => setIsStaff(false)} />}/>
            <Route path="/ManageCats" element={<ManageCats exitStaffView={() => setIsStaff(false)} />}/>
            <Route path="/AdoptionApplications" element={<AdoptionApplications exitStaffView={() => setIsStaff(false)} />}/>
            <Route path="/ManageEvents" element={<ManageEvents exitStaffView={() => setIsStaff(false)} />}/>
            <Route path="/VolunteerApplications" element={<VolunteerApplications exitStaffView={() => setIsStaff(false)} />}/>
            <Route path="/EventReservations" element={<EventReservations exitStaffView={() => setIsStaff(false)} />}/>
            <Route path="/ManageCafe" element={<ManageCafe exitStaffView={() => setIsStaff(false)} />}/>
            <Route path="/addEvent" element={<AddEventForm exitStaffView={() => setIsStaff(false)} />}/>
            <Route path="/addCat" element={<AddCatForm exitStaffView={() => setIsStaff(false)} />}/>
            <Route path="/addCafeItem" element={<AddCafeItemForm exitStaffView={() => setIsStaff(false)} />}/>
        </Routes>
        </>
    );
}
  return (
    <>
    <Header>{isStaff ? (
        <button type="button" onClick={goToStaffDashboard}>
          Return to Staff Dashboard
        </button>
      ) : (
        <StaffLogin
          enterStaffView={() => {
            setIsStaff(true);
            goToStaffDashboard();
          }}
        />
      )}
      </Header>    
      <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cats" element={<MeetTheCats />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/events" element={<Events />} />
          <Route path="/cats/:id" element={<CatDetails />} />
          
          <Route path="*"
            element={
              <ErrorPage>
                <p>Sorry, we couldn't find that page.</p>
              </ErrorPage>
            } />
      </Routes>
    <Footer>
      {isStaff ? (
        <button type="button" onClick={goToStaffDashboard}>
          Return to Staff Dashboard
        </button>
      ) : (
        <StaffLogin
          enterStaffView={() => {
            setIsStaff(true);
            goToStaffDashboard();
          }}
        />
      )}
    </Footer>
    </>
  );
}

export default App
