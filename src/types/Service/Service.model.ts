export interface Service {
  id: string;
  title: string;
  description: string;
  svg: string;
  cta: string;
  websiteConfigId: string | null;
}

export interface CreateServiceDTO {
  title: string;
  description: string;
  svg: string;
  cta?: string;
  websiteConfigId?: string;
}

export interface UpdateServiceDTO {
  title?: string;
  description?: string;
  svg?: string;
  cta?: string;
  websiteConfigId?: string;
}

export interface ServiceResponse {
  message: string;
  data: Service;
}

export interface ServicesResponse {
  message: string;
  data: Service[];
}
