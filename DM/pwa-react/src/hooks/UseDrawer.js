import { useState } from "react";

export const useDrawer = (initialState = false) => {
  const [openDrawer, setOpenDrawer] = useState(initialState);

  // const toggleDrawer = useCallback(() => setOpenDrawer(initialState => !initialState), []);
  setOpenDrawer(true);
  return [openDrawer, setOpenDrawer];
};
