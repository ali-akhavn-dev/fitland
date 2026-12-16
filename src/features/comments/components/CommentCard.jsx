import Avatar from "@/assets/images/product/avatar.jpg";
import Star from "@/components/ui/Icon/Star";
import { BASE_URL_IMAGE } from "@/constants";

function CommentCard({ content, user, rating }) {
  const avatarSrc = user.avatar ? `${BASE_URL_IMAGE}${user.avatar}` : Avatar;

  return (
    <article className="border border-cbcbcb rounded-small space-y-4 pt-2 pb-6 px-4">
      {/* Avatar */}
      <div className="flex-between">
        <div className="flex-ic gap-5">
          <div className="size-20 rounded-full overflow-hidden hidden lg:block shadow-[0_0_2px_rgba(0,0,0,0.4)]">
            <img src={avatarSrc} alt="avatar" />
          </div>
          <span className="text-secondary">{user.fullName}</span>
        </div>

        <div className="flex-ic gap-0.5" dir="ltr">
          {Array.from({ length: 5 }, (_, i) => i + 1).map((star) => {
            const filled = star <= rating;
            return <Star key={star} fill={filled ? "#fb7649" : ""} />;
          })}
        </div>
      </div>

      <div className="text-sm lg:text-lg text-404040 pr-4 lg:pr-22.5">
        <p>{content}</p>
      </div>
    </article>
  );
}

export default CommentCard;
