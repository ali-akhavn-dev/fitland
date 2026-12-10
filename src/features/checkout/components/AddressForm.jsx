import Button from "@/components/ui/Button/Button";
import useProvinces from "../hooks/useProvinces";
import CheckoutInput from "./CheckoutInput";
import Checkbox from "@/components/ui/Checkbox";
import FloatingInput from "@/components/ui/Input/FloatingInput";
import CheckoutSelectField from "./CheckoutSelectField";

function AddressForm() {
  const { provinces, isLoading, error } = useProvinces();

  return (
    <div className="space-y-8 mt-6">
      <div className="custom-wrapper h-118 overflow-auto pl-2">
        <form className="flex flex-col gap-7">
          <div className="space-y-4">
            <p className="text-sm lg:text-lg text-606060">نشانی شما</p>

            <CheckoutInput label="آدرس" name="address" />

            <Button
              dir="ltr"
              className="w-max mr-auto bg-transparent font-IRANSansX-Regular text-primary"
              text="تغییر موقعیت مکانی"
            ></Button>
          </div>

          <div className="space-y-4">
            <p className="text-sm lg:text-lg text-606060">
              آدرس خود را تکمیل کنید:
            </p>

            <div className="flex flex-col gap-8 lg:frame lg:px-5.5 lg:py-6">
              <div className="flex flex-col gap-8 lg:gap-5 lg:flex-row lg:*:grow">
                <CheckoutSelectField
                  label="استان"
                  name="provinceId"
                  options={provinces}
                  required
                />

                <CheckoutSelectField name="cityId" label="شهر" required />
              </div>

              <div className="flex flex-col gap-8 lg:gap-5 lg:flex-row lg:*:grow">
                <FloatingInput label="پلاک" name="plaque" required />

                <FloatingInput label="واحد" name="unit" />
              </div>

              <div className="lg:*:w-1/2 flex flex-col lg:gap-5 lg:flex-row lg:*:grow">
                <FloatingInput label="کدپستی" name="postalCode" required />
                <div className=""></div>
              </div>
            </div>
          </div>

          {/* به چه کسی تحویل داده شود */}
          <div className="space-y-4">
            <p className="text-sm lg:text-lg text-606060">
              به چه کسی تحویل داده شود:
            </p>

            <div className="flex-ic gap-5">
              <Checkbox size={18} />
              <p className="text-xs lg:text-sm text-606060">
                گیرنده سفارش خودم هستم.
              </p>
            </div>

            <div className="flex flex-col gap-8 lg:gap-5 lg:flex-row lg:frame *:grow lg:px-5.5 lg:py-6">
              <FloatingInput label="نام گیرنده" name="recipientName" required />

              <FloatingInput
                label="موبایل گیرنده"
                name="recipientMobile"
                required
              />
            </div>
          </div>
        </form>
      </div>

      <Button
        text="ثبت آدرس"
        className="w-34! h-14 mr-auto text-white bg-secondary-400"
      ></Button>
    </div>
  );
}

export default AddressForm;
