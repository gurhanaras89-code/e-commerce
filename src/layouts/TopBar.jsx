import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaUser,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Link, useHistory, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/actions/clientActions";

function TopBar() {
  const dispatch = useDispatch();
  const history = useHistory();
  const location = useLocation();
  const user = useSelector((state) => state.client.user);
  const userLabel = user.name || user.email;

  const handleLogout = () => {
    dispatch(logout());
    history.replace("/");
  };

  return (
    <div className="bg-[#252B42] text-white">
      <div
        className="flex h-14 w-full items-center justify-between text-sm"
        style={{
          maxWidth: "1050px",
          margin: "0 auto",
        }}
      >

        {/* Sol taraf */}
        <div className="flex items-center gap-6 font-semibold">
          <div className="flex items-center gap-2">
            <FaPhoneAlt size={14} />
            <span>(225) 555-0118</span>
          </div>

          <div className="flex items-center gap-2">
            <FaEnvelope size={14} />
            <span>wit@gmail.com</span>
          </div>
        </div>

        {/* Orta */}
        <p className="font-semibold">
          Follow Us and get a chance to win 80% off
        </p>

        {/* Sağ taraf */}
        <div className="flex items-center gap-4">
          <span className="font-semibold">Follow Us :</span>

          <a href="https://www.instagram.com/github/" target="_blank" rel="noopener noreferrer" aria-label="GitHub on Instagram" title="Instagram">
            <FaInstagram className="cursor-pointer" />
          </a>
          <a href="https://www.youtube.com/@GitHub" target="_blank" rel="noopener noreferrer" aria-label="GitHub on YouTube" title="YouTube">
            <FaYoutube className="cursor-pointer" />
          </a>
          <a href="https://www.facebook.com/GitHub/" target="_blank" rel="noopener noreferrer" aria-label="GitHub on Facebook" title="Facebook">
            <FaFacebookF className="cursor-pointer" />
          </a>
          <a href="https://x.com/github" target="_blank" rel="noopener noreferrer" aria-label="GitHub on X" title="X">
            <FaXTwitter className="cursor-pointer" />
          </a>

          {user.email ? (
            <div className="ml-2 flex items-center gap-3">
              <span className="flex items-center gap-2 font-semibold" title={user.email}>
                <FaUser aria-hidden="true" />
                <span>{userLabel}</span>
              </span>
              <button type="button" onClick={handleLogout} className="font-semibold text-inherit underline underline-offset-2">
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link
                to={{ pathname: "/login", state: { from: location } }}
                className="ml-2 flex items-center gap-2 cursor-pointer font-semibold text-inherit no-underline"
              >
                <FaUser />
                <span>Login</span>
              </Link>
              <Link to="/signup" className="font-semibold text-inherit no-underline">
                <span>Register</span>
              </Link>
            </>
          )}
        </div>

      </div>
    </div>
  );
}

export default TopBar;