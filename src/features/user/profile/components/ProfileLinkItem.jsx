import { NavLink } from "react-router";

import { Heart, Location, Message, Note, UserSquare } from "iconsax-reactjs";

function ProfileLinkItem({ menu }) {
  const iconMap = {
    UserSquare: <UserSquare size={20} />,
    Note: <Note size={20} />,
    Heart: <Heart size={20} />,
    Location: <Location size={20} />,
    Message: <Message size={20} />,
  };

  return (
    <li>
      <NavLink
        to={`/profile${menu.href}`}
        end
        state={menu.label}
        className={({ isActive }) =>
          isActive
            ? "profile-link lg:text-secondary-400 lg:border-secondary-400"
            : "profile-link"
        }
      >
        {iconMap[menu.icon]}
        <span>{menu.label}</span>
      </NavLink>
    </li>
  );
}

export default ProfileLinkItem;
