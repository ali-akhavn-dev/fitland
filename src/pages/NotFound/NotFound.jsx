import NavButton from "@/components/ui/Button/NavButton";
import notFound from "@/assets/images/not-found.png";
import { Home2 } from "iconsax-reactjs";

function NotFound() {
  return (
    <div className="container">
      <div className="flex-center flex-col gap-10 mt-15 mb-22.5 lg:mt-30 lg:mb-16">
        <div className="min-h-38 lg:min-h-66">
          <img src={notFound} alt="not-found" />
        </div>
        <span className="font-IRANSansX-DemiBold text-lg text-secondary">
          متاسفانه صفحه مورد نظر پیدا نشد :(
        </span>

        <NavButton
          to="/"
          text="برگشت به صفحه اصلی"
          className="bg-secondary-400 h-14 lg:h-10! w-full lg:w-auto lg:px-5 font-IRANSansX-Medium! text-base!"
        >
          <Home2 />
        </NavButton>
      </div>
    </div>
  );
}

export default NotFound;
