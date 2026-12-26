// formState:{errors}
import * as z from 'zod'

export const registerScheme = z.object({
    name: z.string().nonempty('This field is Required!').min(3).max(10),
    email: z.string().nonempty('This field is Required!').email(),
    password: z.string().nonempty('This field is Required!').regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        'Password must be at least 8 characters long and include an uppercase letter, a lowercase letter, a number, and a special character (@$!%*?&)'),
    rePassword: z.string().nonempty('This field is Required!'),
    dateOfBirth: z.string().nonempty('This field is Required!').refine((data) => {
        const myYear = new Date(data).getFullYear();
        const thisYear = new Date().getFullYear();

        return thisYear - myYear > 10;
    },
        { error: 'age < 10' }
    ),
    gender: z.enum(['female', 'male']),
}).refine((data) => data.password === data.rePassword, { error: 'password &repeatPassword dont match', path: ['rePassword'], });

export type registerDataType = z.infer<typeof registerScheme>