import type { Auth } from "~/types/auth";

export const useUser = (): Auth => {
    const user = {
        id: 1,
        name: 'John Doe',
        email: 'john.doe@example.com'
    };

    return user;
}
