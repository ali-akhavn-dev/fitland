import useProvinces from "../hooks/useProvinces"

function AddressForm() {
  const { provinces, isLoading, error } = useProvinces()

  return (
    <div>AddressForm</div>
  )
}

export default AddressForm