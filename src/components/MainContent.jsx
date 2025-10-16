import React from 'react'
import { useLocation, useRoutes } from 'react-router-dom';
import routes from '../config/routes';
import sideBarMenu from '../config/sideBarMenu';

function MainContent() {
  const element = useRoutes(routes);
  const { pathname } = useLocation()
  const menu = sideBarMenu?.find(({ url }) => `/${url}` === pathname);
  const title = menu ? menu?.name : 'Dashboard';
  return (
    <div className="flex flex-col flex-1 p-6 bg-gray-800 min-h-screen">
      <h1 className="text-2xl text-left font-semibold mb-2">{title}</h1>
      {element}
      </div>
  )
}

export default MainContent