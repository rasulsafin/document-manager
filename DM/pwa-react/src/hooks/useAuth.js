import { useSelector } from "react-redux";
import { selectCurrentUser } from "../services/authSlice";
import { selectAllUsers } from "../services/usersSlice";

export const useAuth = () => {
  const currentUserId = useSelector(selectCurrentUser)?.id;
  const user = useSelector(selectAllUsers).filter(
    (el) => el?.id === Number(currentUserId)
  )[0];

  const fullName = user ? `${user.name} ${user.lastName}` : " ";

  return { fullName };
};
