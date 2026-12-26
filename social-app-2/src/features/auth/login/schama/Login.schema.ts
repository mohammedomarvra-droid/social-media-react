// formState:{errors}
import * as z from 'zod'

export const loginScheme = z.object({
    email: z.string().nonempty('This field is Required!').email(),
    password: z.string().nonempty('This field is Required!').regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        'Password must be at least 8 characters long and include an uppercase letter, a lowercase letter, a number, and a special character (@$!%*?&)'),

})

export type loginDataType = z.infer<typeof loginScheme>