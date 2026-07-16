export interface ContactFormValue {
  nombre: string;
  correo: string;
  telefono: string;
  mensaje: string;
  privacidad: boolean;
  sitioWeb: string;
}

export interface ContactResponse { success: boolean; message: string; }
