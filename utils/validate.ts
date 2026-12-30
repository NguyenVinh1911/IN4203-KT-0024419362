interface BookingForm {
  name: string;
  phone: string;
}

export interface BookingErrors {
  name?: string;
  phone?: string;
}

// Returns an object of error messages; empty object means the form is valid
export function validateBooking({ name, phone }: BookingForm): BookingErrors {
  const errors: BookingErrors = {};

  if (!name.trim()) {
    errors.name = 'Họ tên không được để trống';
  }

  if (!/^0\d{9}$/.test(phone.trim())) {
    errors.phone = 'Số điện thoại gồm 10 chữ số, bắt đầu bằng 0';
  }

  return errors;
}
