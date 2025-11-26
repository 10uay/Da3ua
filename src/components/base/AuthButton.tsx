import { useNavigate, Link } from "react-router-dom";
import { TbLogout, TbLogin } from "react-icons/tb";
import { useUserStore } from "@/zustand/userStore";
import { ShinyButton } from "@/components/magicui/shiny-button";

export default function AuthButton() {
  const { currentUser, logOut } = useUserStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logOut();
    navigate("/");
  };

  return currentUser ? (
    <ShinyButton onClick={handleLogout}>
      <TbLogout size={23} />
    </ShinyButton>
  ) : (
    <Link to="/login">
      <ShinyButton>
        <TbLogin size={23} />
      </ShinyButton>
    </Link>
  );
}
