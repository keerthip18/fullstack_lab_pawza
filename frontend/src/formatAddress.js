// Puts an address on one line. filter(Boolean) skips the empty parts.
export function formatAddress(address) {
  return [
    address.address_line1,
    address.address_line2,
    address.city,
    address.state,
    address.zip_code,
  ]
    .filter(Boolean)
    .join(', ')
}
