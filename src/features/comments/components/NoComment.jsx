import noComment from "@/assets/images/comments-off.png";

function NoComment() {
  return (
    <div className="mx-auto flex-center flex-col gap-6">
      <div className="">
        <img src={noComment} alt="comment-off" />
      </div>
      <span className="font-IRANSansX-DemiBold text-xs lg:text-base text-secondary">
        هنوز هیچ نظری ثبت نشده است!
      </span>
    </div>
  );
}

export default NoComment;
