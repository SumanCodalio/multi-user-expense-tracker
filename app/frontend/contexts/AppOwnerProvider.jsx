import { useEffect } from 'react';
import { useRhinoContext } from '@rhino-project/core';

export const AppOwnerProvider = ({ children }) => {
  const { user, baseOwner, usersRoles, setBaseOwner } = useRhinoContext();

  useEffect(() => {
    if (user && !baseOwner && usersRoles?.length) {
      setBaseOwner(usersRoles[0]?.organization ?? null);
    }
  }, [user, baseOwner, usersRoles, setBaseOwner]);

  return <>{children}</>;
};

export default AppOwnerProvider;
