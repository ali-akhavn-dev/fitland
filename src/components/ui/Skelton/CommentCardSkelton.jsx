function CommentCardSkelton() {
  return (
    <article className="flex flex-col col-span-full sm:flex-row gap-8 md:gap-6 bg-f9f9f9 frame border-skelton sm:p-4 animate-pulse select-none overflow-hidden">
      <div className="w-full sm:size-40 h-[260px] min-[450px]:h-90 shrink-0 rounded-small bg-skelton"></div>

      <div className="w-full md:w-full flex flex-col md:justify-between gap-3 pb-5 px-4 sm:p-0">
        <div className="h-7 flex justify-between items-start gap-3 bg-skelton rounded-small"></div>

        <span className="h-7 md:h-4.5 bg-skelton rounded-small"></span>

        <div className="h-10 md:h-5 flex-ic gap-1 bg-skelton rounded-small"></div>
        <div className="w-30 h-8 md:h-5 mr-auto bg-skelton rounded-small"></div>
      </div>
    </article>
  );
}

export default CommentCardSkelton;
