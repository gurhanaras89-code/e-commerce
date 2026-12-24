import { useEffect, useState } from "react";
import {
  FaSearch,
  FaShoppingCart,
  FaHeart,
  FaUser,
} from "react-icons/fa";
import { FaChevronDown } from "react-icons/fa6";
import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Gravatar from "react-gravatar";
import { fetchCategories } from "../store/actions/productActions";
import { getCategoryGender, getCategoryPath, getCategoryTitle } from "../utils/categoryUtils";
import "./Navbar.css";

function Navbar() {
  const dispatch = useDispatch();
  const location = useLocation();
  const user = useSelector((state) => state.client.user);
  const avatarUrl = user.image || user.image_url || user.avatar || user.avatar_url || user.picture || user.profile_picture || user.profilePicture;
  const [avatarFailed, setAvatarFailed] = useState(false);
  const { categories, categoriesError, categoriesFetchState } = useSelector((state) => state.product);
  const categoryGroups = categories.reduce((groups, category) => {
    const gender = getCategoryGender(category);
    if (!gender) return groups;
    if (!groups[gender]) groups[gender] = [];
    groups[gender].push(category);
    return groups;
  }, {});

  const retryCategories = () => dispatch(fetchCategories()).catch(() => {});

  useEffect(() => {
    setAvatarFailed(false);
  }, [avatarUrl]);

  return (
    <nav className="bg-white">
      <div
        className="flex items-center justify-between px-6 lg:px-0"
        style={{
          maxWidth: "1050px",
          margin: "0 auto",
          height: "58px",
        }}
      >
        {/* LOGO */}
        <h1 className="text-[24px] font-bold text-[#252B42]">
          Bandage
        </h1>

        {/* MENU */}
        <ul className="flex items-center gap-3 md:gap-5 lg:gap-6 text-[12px] md:text-[13px] lg:text-[14px] font-semibold text-[#737373] whitespace-nowrap">
          <li className="cursor-pointer hover:text-[#23A6F0]">
            <Link to="/">Home</Link>
          </li>

          <li className="shop-menu-item flex items-center gap-2 cursor-pointer hover:text-[#23A6F0]">
            <Link to="/shop" className="flex items-center gap-2">
              Shop
              <FaChevronDown size={10} />
            </Link>
            <div className="shop-dropdown">
              {categoriesFetchState === "FETCHING" && <p role="status">Loading categories...</p>}
              {categoriesFetchState === "ERROR" && (
                <div className="shop-dropdown-error" role="alert">
                  <span>{categoriesError}</span>
                  <button type="button" onClick={retryCategories}>Retry</button>
                </div>
              )}
              {categoriesFetchState === "FETCHED" && (
                <div className="shop-dropdown-groups">
                  {Object.entries(categoryGroups).map(([gender, group]) => (
                    <section className="shop-dropdown-group" key={gender}>
                      <h2>{gender === "kadin" ? "Women" : gender === "erkek" ? "Men" : gender}</h2>
                      {group.map((category) => {
                        const path = getCategoryPath(category);
                        return path ? (
                          <Link
                            to={{ pathname: path, search: location.search }}
                            key={category.id}
                          >
                            {getCategoryTitle(category)}
                          </Link>
                        ) : null;
                      })}
                    </section>
                  ))}
                </div>
              )}
            </div>
          </li>

          <li className="cursor-pointer hover:text-[#252B42]">
            <Link to="/about">About</Link>
          </li>

          <li className="cursor-pointer hover:text-[#252B42]">
            <Link to="/blog">Blog</Link>
          </li>

          <li className="cursor-pointer hover:text-[#252B42]">
            <Link to="/contact">Contact</Link>
          </li>

          <li className="cursor-pointer hover:text-[#23A6F0]">
            <Link to="/team">Team</Link>
          </li>
        </ul>

        {/* SAĞ TARAF */}
        <div className="flex items-center gap-5 text-[#23A6F0]">

          {/* LOGIN / REGISTER */}
          {user.email ? (
            <div className="flex items-center gap-2" title={user.email}>
              {avatarUrl && !avatarFailed ? (
                <img src={avatarUrl} alt="" className="h-[26px] w-[26px] rounded-full object-cover" onError={() => setAvatarFailed(true)} />
              ) : (
                <Gravatar email={user.email} size={26} default="mp" className="rounded-full" />
              )}
              <span className="text-[14px] font-semibold whitespace-nowrap">{user.email}</span>
            </div>
          ) : (
            <div className="flex items-center gap-3 whitespace-nowrap">
              <Link to={{ pathname: "/login", state: { from: location } }} className="flex items-center gap-2 cursor-pointer"><FaUser size={15} /><span className="text-[14px] font-semibold">Login</span></Link>
              <Link to="/signup" className="text-[14px] font-semibold">Register</Link>
            </div>
          )}

          {/* SEARCH */}
          <FaSearch
            size={17}
            className="cursor-pointer"
          />

          {/* CART */}
          <div className="flex items-center gap-1 cursor-pointer">
            <FaShoppingCart size={17} />
            <span className="text-[12px]">1</span>
          </div>

          {/* FAVORITES */}
          <div className="flex items-center gap-1 cursor-pointer">
            <FaHeart size={17} />
            <span className="text-[12px]">1</span>
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
