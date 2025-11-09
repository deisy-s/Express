import {z} from 'zod';
export const registerSchema = z.object({
    name: z.string({required_error: "El nombre es obligatorio"}),
    email: z.string({required_error: "El correo es obligatorio"}).email("El correo no es válido"),
    password: z.string({required_error: "La contraseña es obligatoria"}).min(6, "La contraseña debe contener al menos 6 caracteres")
});

