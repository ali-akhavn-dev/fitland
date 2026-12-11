import Button from "@/components/ui/Button/Button";
import useProvinces from "../hooks/useProvinces";
import CheckoutInput from "./CheckoutInput";
import Checkbox from "@/components/ui/Checkbox";
import FloatingInput from "@/components/ui/Input/FloatingInput";
import CheckoutSelectField from "./CheckoutSelectField";
import useNewAddress from "../hooks/useNewAddress";
import useReverseGeocding from "../hooks/useReverseGeocding";

function AddressForm({ position, setStep, onReset, onRefresh }) {
  const { provinces, isLoading, error: provinceError } = useProvinces();

  const { geography, isLoading: geographyLoading } =
    useReverseGeocding(position);

  const {
    addressForm,
    cities,
    loadingCities,
    isRecipient,
    error,
    checkValidation,
    handleChangeAddress,
    handleChangeRecipient,
    handleSubmitAddress,
  } = useNewAddress(position, onReset, onRefresh);

  const province = geography.subdivisions?.ostan?.title;
  const city = geography.subdivisions?.shahr?.title;

  const returnToMapStep = () => {
    setStep("map");
    handleChangeAddress("", "provinceId");
    handleChangeAddress("", "cityId");
  };

  return (
    <div className="space-y-8 mt-6">
      <div className="custom-wrapper h-118 overflow-auto pl-2">
        <form className="flex flex-col gap-7">
          <div className="space-y-4">
            <p className="text-sm lg:text-lg text-606060">نشانی شما</p>

            <CheckoutInput
              label="آدرس"
              geocodeValue={geography.address}
              value={addressForm.address}
              name="address"
              onChange={handleChangeAddress}
              required
              onValidation={checkValidation}
            />

            <Button
              onClick={returnToMapStep}
              dir="ltr"
              className="w-max mr-auto bg-transparent font-IRANSansX-Regular text-sm lg:text-base text-primary"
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
                  value={province ?? addressForm.provinceId}
                  geocodeValue={province}
                  label="استان"
                  name="provinceId"
                  options={provinces}
                  onChange={handleChangeAddress}
                  required
                />

                <CheckoutSelectField
                  value={city ?? addressForm.cityId}
                  geocodeValue={city}
                  name="cityId"
                  label="شهر"
                  options={cities}
                  onChange={handleChangeAddress}
                  required
                />
              </div>

              <div className="flex flex-col gap-8 lg:gap-5 lg:flex-row lg:*:grow">
                <FloatingInput
                  label="پلاک"
                  value={addressForm.plaque}
                  name="plaque"
                  onChange={handleChangeAddress}
                  required
                  onValidation={checkValidation}
                />

                <FloatingInput
                  label="واحد"
                  value={addressForm.unit}
                  name="unit"
                  onChange={handleChangeAddress}
                  onValidation={checkValidation}
                />
              </div>

              <div className="lg:*:w-1/2 flex flex-col lg:gap-5 lg:flex-row lg:*:grow">
                <FloatingInput
                  label="کدپستی"
                  value={addressForm.postalCode}
                  name="postalCode"
                  onChange={handleChangeAddress}
                  required
                  onValidation={checkValidation}
                />
              </div>
            </div>
          </div>

          {/* به چه کسی تحویل داده شود */}
          <div className="space-y-4">
            <p className="text-sm lg:text-lg text-606060">
              به چه کسی تحویل داده شود:
            </p>

            <div className="flex-ic gap-5">
              <Checkbox
                size={18}
                checked={isRecipient}
                onChange={handleChangeRecipient}
              />
              <p className="text-xs lg:text-sm text-606060">
                گیرنده سفارش خودم هستم.
              </p>
            </div>

            <div className="flex flex-col gap-8 lg:gap-5 lg:flex-row lg:frame *:grow lg:px-5.5 lg:py-6">
              <FloatingInput
                label="نام گیرنده"
                value={addressForm.recipientName}
                name="recipientName"
                onChange={handleChangeAddress}
                required
                isDisabled={isRecipient}
                onValidation={checkValidation}
              />

              <FloatingInput
                label="موبایل گیرنده"
                value={addressForm.recipientMobile}
                name="recipientMobile"
                onChange={handleChangeAddress}
                required
                isDisabled={isRecipient}
                onValidation={checkValidation}
              />
            </div>
          </div>
        </form>
      </div>

      <Button
        onClick={handleSubmitAddress}
        text="ثبت آدرس"
        className="w-28! h-12! lg:w-34! lg:h-14 mr-auto text-white bg-secondary-400"
      ></Button>
    </div>
  );
}

export default AddressForm;
