import { faker } from '@faker-js/faker';

export const generateSignUpData = () => {

    const password = 'England@123456';

    return {
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        email: faker.internet.email().toLowerCase(),
        password: password,
        confirmPassword: password,
        group: '2nd Group 2026 (2026)'
    };
};
