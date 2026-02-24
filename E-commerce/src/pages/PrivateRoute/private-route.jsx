import { Outlet, Navigate } from 'react-router-dom';
const PrivateRoute = () => {
  return localStorage.getItem('TOKEN') ? <Outlet /> : <Navigate to={'/'} />;
};
export default PrivateRoute;
