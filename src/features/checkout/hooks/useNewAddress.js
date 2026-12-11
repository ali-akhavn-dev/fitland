import { useState, useEffect, useRef, useContext } from "react";

import { toast } from "sonner";

import { AuthContext } from "@/context/Auth";
import { addressSchema } from "../validation/schema";
import { getEnglishDigits, validateSchema } from "@/utils/helper";
import { addNewAddress, getCities } from "../services/checkout.service";
import { normalizeLocations } from "../utils";

function useNewAddress(position, onReset, onRefresh) {
  const [cities, setCities] = useState([]);
  const [loadingCities, setLoadingCities] = useState(null);
  const [error, setError] = useState(null);

  const controllerRef = useRef(null);

  const [addressForm, setAddressForm] = useState({
    address: "",
    provinceId: "",
    cityId: "",
    postalCode: "",
    plaque: "",
    unit: "",
    recipientName: "",
    recipientMobile: "",
    latitude: position.lat,
    longitude: position.lng,
    isDefault: true,
  });

  const [isRecipient, setIsRecipient] = useState(false);

  const { user } = useContext(AuthContext);

  const handleChangeAddress = (value, name) => {
    if (name === "postalCode") {
      return setAddressForm((prev) => ({
        ...prev,
        [name]: getEnglishDigits(value),
      }));
    }

    setAddressForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleChangeRecipient = () => {
    setIsRecipient((prev) => !prev);
  };

  const checkValidation = (setError, name) => {
    const outputValidation = addressSchema.safeParse(addressForm);
    const isAddressValid = outputValidation.success;

    if (!isAddressValid) {
      const error = outputValidation.error.issues.find((issue) =>
        issue.path.includes(name),
      );
      setError(error?.message ?? "");
    }
  };

  const handleSubmitAddress = async () => {
    const isAddressValid = validateSchema(addressSchema, addressForm, true);

    if (!isAddressValid) return;

    try {
      const res = await addNewAddress(addressForm);
      onRefresh();
      onReset();
      toast.success(res.message || "آدرس با موفقیت ایجاد شد.");
    } catch (error) {
      console.log(error);
    }
  };

  const fetchCities = async () => {
    setLoadingCities(true);
    controllerRef.current = new AbortController();
    try {
      const res = await getCities(
        addressForm.provinceId,
        controllerRef.current.signal,
      );
      if (res.success) {
        const cities = normalizeLocations(res.data.cities);
        setCities(cities);
      }
    } catch (err) {
      setError(err?.data?.message ?? "خطا در دریافت شهر ها");
    } finally {
      setLoadingCities(false);
    }
  };

  useEffect(() => {
    if (addressForm.provinceId) {
      fetchCities();
      setAddressForm((prev) => ({ ...prev, cityId: "" }));
    }
  }, [addressForm.provinceId]);

  useEffect(() => {
    if (!isRecipient) {
      return setAddressForm((prev) => ({
        ...prev,
        recipientName: "",
        recipientMobile: "",
      }));
    }

    setAddressForm((prev) => ({
      ...prev,
      recipientName: user.fullName,
      recipientMobile: user.mobile,
    }));
  }, [isRecipient]);

  return {
    addressForm,
    isRecipient,
    handleChangeAddress,
    handleSubmitAddress,
    cities,
    loadingCities,
    error,
    handleChangeRecipient,
    checkValidation,
  };
}

export default useNewAddress;
