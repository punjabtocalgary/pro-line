export interface ServiceInquiry {
  customer_name: string;
  email: string;
  phone: string;
  service_type: string;
  car_make: string;
  car_model: string;
  car_year: string;
  message: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}
